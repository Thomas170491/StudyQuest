import { Injectable } from '@angular/core';

import { Observable } from 'rxjs';
import {
  Firestore,
  collection,
  collectionData,
  addDoc,
  doc,
  updateDoc,
  deleteDoc
} from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root'
})
export class FirestoreService {

  constructor(private firestore: Firestore) { }

  // Method to load data from Firestore
  loadData(collectionName: string): Observable<any[]> {
    const collectionRef = collection(this.firestore, collectionName);
    return collectionData(collectionRef, { idField: 'id' });
  }
  async addData(collectionName: string, data: any): Promise<void> { 
    const collectionRef = collection(this.firestore, collectionName);
    await addDoc(collectionRef, data);
  } 
  async updateData(collectionName: string, id: string, data: any): Promise<void> {
    const collectionRef = collection(this.firestore, collectionName);
    await  updateDoc(doc(collectionRef, id), data);
  }

async deleteData(collectionName: string, id: string): Promise<void> {
  const fbDoc = doc(this.firestore, collectionName, id);
  await deleteDoc(fbDoc);
}
}
