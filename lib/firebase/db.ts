import { db } from "./config";
import { collection, getDocs, getDoc, doc, query, where, orderBy, limit } from "firebase/firestore";

export interface Product {
    id: string;
    title: string;
    description: string;
    price: number;
    category: string;
    creatorId: string;
    creatorName: string;
    thumbnail: string;
    images: string[];
    techStack: string[];
    features: string[];
    rating: number;
    reviewsCount: number;
    salesCount: number;
    demoUrl?: string;
    createdAt: string;
}

export async function getProducts(filters?: { category?: string; techStack?: string; limit?: number }) {
    try {
        let q = collection(db, "products");
        const constraints = [];

        if (filters?.category && filters.category !== 'All Categories') {
            constraints.push(where("category", "==", filters.category));
        }

        // For simplicity in a basic setup, we aren't doing array-contains for multiple, but assuming single for now
        if (filters?.techStack && filters.techStack !== 'All Tech') {
            constraints.push(where("techStack", "array-contains", filters.techStack));
        }

        if (filters?.limit) {
            constraints.push(limit(filters.limit));
        }

        // Default sorting for display
        constraints.push(orderBy("createdAt", "desc"));

        const finalQuery = query(q, ...constraints);
        const querySnapshot = await getDocs(finalQuery);

        const products: Product[] = [];
        querySnapshot.forEach((doc) => {
            products.push({ id: doc.id, ...doc.data() } as Product);
        });

        return products;
    } catch (error) {
        console.error("Error fetching products:", error);
        return [];
    }
}

export async function getProductById(id: string): Promise<Product | null> {
    try {
        const docRef = doc(db, "products", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as Product;
        } else {
            return null;
        }
    } catch (error) {
        console.error("Error fetching product:", error);
        return null;
    }
}
