import { collection, addDoc, serverTimestamp, doc, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';

export const seedDatabase = async (sellerId: string) => {
  const products = [
    {
      sellerId,
      sellerName: "Jeunesse d'Afrique Creator",
      name: "Tissu Batik Traditionnel",
      description: "Tissu fait main avec des techniques ancestrales. 100% coton, teint naturellement.",
      price: 25000,
      stock: 50,
      category: "Mode",
      type: "physical",
      imageUrls: ["https://images.unsplash.com/photo-1590736704728-f4730bb30770?w=800&q=80"],
      isPromoted: true,
      promotionPrice: 20000,
      promotionEndDate: new Date(Date.now() + 86400000 * 7),
      createdAt: serverTimestamp(),
    },
    {
       sellerId,
       sellerName: "Jeunesse d'Afrique Creator",
       name: "Statuette en Ébène",
       description: "Magnifique sculpture en bois d'ébène massif représentant la fertilité.",
       price: 75000,
       stock: 5,
       category: "Artisanat",
       type: "physical",
       imageUrls: ["https://images.unsplash.com/photo-1577720580479-7d839d829854?w=800&q=80"],
       createdAt: serverTimestamp(),
    },
    {
      sellerId,
      sellerName: "Jeunesse d'Afrique Creator",
      name: "Kit Formation E-commerce",
      description: "Tout ce qu'il faut savoir pour lancer son business en Afrique aujourd'hui. (PDF + Vidéos)",
      price: 15000,
      stock: 999,
      category: "Numérique",
      type: "digital",
      imageUrls: ["https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&q=80"],
      createdAt: serverTimestamp(),
    }
  ];

  for (const p of products) {
    await addDoc(collection(db, 'products'), p);
  }

  // Add dummy live
  await addDoc(collection(db, 'lives'), {
    sellerId,
    sellerName: "Aminata",
    title: "Vente Flash Artisanat Togolais 🇹🇬",
    tiktokUrl: "https://player.vimeo.com/video/510888127",
    status: 'live',
    startedAt: serverTimestamp()
  });

  alert("Données de démonstration ajoutées avec succès !");
};
