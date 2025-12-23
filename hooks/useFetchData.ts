import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { collection, doc, onSnapshot, query, Query, QueryConstraint } from 'firebase/firestore'
import { firestore } from '@/config/firebase'

const useFetchData = <T>(
  collectionName: string,
  constraints: QueryConstraint[] = []

) => {
  const [data, setdata] = useState<T[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)


  useEffect(() => {
    console.log(`[useFetchData] Fetching: ${collectionName}`);
    if (!collectionName) {
      setLoading(false);
      return;
    }

    const collectionRef = collection(firestore, collectionName)
    const q = query(collectionRef, ...constraints)

    const unsub = onSnapshot(
      q,
      (snapshot) => {

        const fetchData = snapshot.docs.map(doc => {
          return {
            id: doc.id,
            ...doc.data()
          };
        }) as T[];

        setdata(fetchData);
        setLoading(false);




      }, (err) => {
        console.log("error fetching data", err);
        setError(err.message);
        setLoading(false);
      }
    );

    return () => unsub();

  }, [collectionName, JSON.stringify(constraints)])


  return {
    data,
    loading,
    error
  }
}

export default useFetchData

const styles = StyleSheet.create({})