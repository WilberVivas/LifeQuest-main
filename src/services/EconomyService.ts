import { firestore } from './FirebaseService'; // Assuming you have this service
import {
  collection,
  doc,
  writeBatch,
  getDoc,
  serverTimestamp,
} from 'firebase/firestore';
import type {
  Transaction,
  Economy,  
  TransactionResult,
  ServiceResult,
} from '../types';

/**
 * Adds a financial transaction and updates the user's economic balance.
 *
 * @param userId The ID of the user performing the transaction.
 * @param transaction The transaction details (amount, type, description).
 * @returns A result object indicating success or failure with a message.
 */
const addTransaction = async (
  userId: string,
  transaction: Omit<Transaction, 'id' | 'createdAt'>
): Promise<ServiceResult<TransactionResult>> => {
  if (!userId) {
    return { status: 'error', message: 'User ID is required.' };
  }

  const userEconomyRef = doc(firestore, 'economy', userId);
  const transactionRef = doc(collection(firestore, `economy/${userId}/transactions`));

  try {
    const batch = writeBatch(firestore);

    // Get current balance
    const economySnap = await getDoc(userEconomyRef);
    const currentEconomy = (economySnap.data() as Economy) ?? { gold: 0, timeTokens: 0 };

    const newGold = currentEconomy.gold + (transaction.currency === 'gold' ? transaction.amount : 0);
    const newTimeTokens = currentEconomy.timeTokens + (transaction.currency === 'timeToken' ? transaction.amount : 0);

    // Check for insufficient funds for purchases
    if (newGold < 0 || newTimeTokens < 0) {
      return { status: 'error', message: 'Insufficient funds.' };
    }

    // Update economy doc
    batch.set(userEconomyRef, { gold: newGold, timeTokens: newTimeTokens }, { merge: true });

    // Create transaction doc
    batch.set(transactionRef, {
      ...transaction,
      createdAt: serverTimestamp(),
    });

    await batch.commit();

    return {
      status: 'success',
      data: {
        newBalance: { gold: newGold, timeTokens: newTimeTokens },
        transactionId: transactionRef.id,
      },
    };
  } catch (error) {
    console.error("Error in addTransaction: ", error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { status: 'error', message: `Failed to process transaction: ${errorMessage}` };
  }
};

/**
 * Retrieves the current economic balance for a user.
 *
 * @param userId The ID of the user.
 * @returns The user's current gold and time token balance.
 */
const getBalance = async (userId: string): Promise<ServiceResult<Economy>> => {
    if (!userId) {
        return { status: 'error', message: 'User ID is required.' };
    }

    try {
        const economyRef = doc(firestore, 'economy', userId);
        const docSnap = await getDoc(economyRef);

        if (docSnap.exists()) {
            return { status: 'success', data: docSnap.data() as Economy };
        } else {
            // Return a default balance if no document exists yet
            return { status: 'success', data: { gold: 0, timeTokens: 0 } };
        }
    } catch (error) {
        console.error("Error in getBalance: ", error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
        return { status: 'error', message: `Failed to fetch balance: ${errorMessage}` };
    }
};

export const EconomyService = {
  addTransaction,
  getBalance,
};
