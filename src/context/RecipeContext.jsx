import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const RecipeContext = createContext(null);

const initialRecipes = [
  {
    id: 1,
    title: "ผัดไทย",
    description: "ผัดไทยแสนอร่อย รสชาติต้นตำรับ เส้นเหนียวนุ่ม กุ้งสดตัวโต",
    servings: 2,
    ingredients: [
      "เส้นผัดไทย 200g",
      "กุ้งสด 100g",
      "ไข่ไก่ 2 ฟอง",
      "ถั่วงอก 100g",
      "น้ำตาลปี๊บ 2 ช้อนโต๊ะ",
      "เต้าหู้เหลือง 50g",
      "กุยช่าย 2 ต้น"
    ],
    instructions: [
      "แช่เส้นผัดไทยในน้ำอุณหภูมิห้องให้นิ่ม พักไว้",
      "ตั้งกระทะใส่น้ำมัน ผัดกุ้งและเต้าหู้เหลืองพอสุก แล้วตอกไข่ยีให้เข้ากัน",
      "ใส่เส้นผัดไทยและปรุงรสด้วยน้ำตาลปี๊บ น้ำปลา และน้ำมะขามเปียก",
      "ผัดไฟแรงจนเส้นดูดน้ำซอสเข้ากันดี",
      "ใส่ถั่วงอกและใบกุยช่าย ผัดเร็วๆ แล้วปิดไฟ ตักเสิร์ฟพร้อมมะนาวสด"
    ],
    tags: ["อาหารไทย", "ผัด", "ง่าย"],
    author: "member1",
    authorId: 2,
    rating: 4.5,
    reviews: [
      { userId: 1, username: "admin", rating: 5, comment: "อร่อยมาก รสชาติกลมกล่อมแท้ๆ!" },
      { userId: 2, username: "member1", rating: 4, comment: "ทำง่าย รสชาติดีตามสูตรเลย" },
    ],
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=800&q=80",
    emoji: "🍜"
  },
  {
    id: 2,
    title: "ต้มยำกุ้งน้ำข้น",
    description: "ต้มยำกุ้งรสจัดจ้าน เปรี้ยว เผ็ด เค็ม หอมกลิ่นสมุนไพรไทย",
    servings: 2,
    ingredients: [
      "กุ้งสด 300g",
      "เห็ดฟาง 100g",
      "มะนาว 3 ลูก",
      "พริกขี้หนู 5 เม็ด",
      "น้ำปลา 2 ช้อนโต๊ะ",
      "ข่า 1 แง่ง",
      "ตะไคร้ 2 ต้น",
      "ใบมะกรูด 4 ใบ",
      "นมข้นจืด 3 ช้อนโต๊ะ",
      "น้ำพริกเผา 1 ช้อนโต๊ะ"
    ],
    instructions: [
      "ต้มน้ำสต๊อกให้เดือด ใส่ข่า ตะไคร้ และใบมะกรูดฉีก ต้มจนมีกลิ่นหอม",
      "ใส่น้ำพริกเผาและนมข้นจืด คนให้ละลายเข้ากัน",
      "ใส่กุ้งสดและเห็ดฟาง ต้มต่อจนกุ้งสุกสีส้มสวยงาม",
      "ปิดไฟ ปรุงรสด้วยน้ำปลา น้ำมะนาว และพริกขี้หนูบุบ",
      "โรยหน้าด้วยผักชีฝรั่งและผักชี พร้อมเสิร์ฟร้อนๆ"
    ],
    tags: ["อาหารไทย", "ต้ม", "เผ็ด"],
    author: "admin",
    authorId: 1,
    rating: 4.8,
    reviews: [
      {
        userId: 2,
        username: "member1",
        rating: 5,
        comment: "เผ็ดจัดจ้าน อร่อยสุดๆ น้ำแกงเข้มข้นมาก",
      },
    ],
    image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=800&q=80",
    emoji: "🍲"
  },
  {
    id: 3,
    title: "ผัดกะเพราไก่ไข่ดาว",
    description: "ผัดกะเพราไก่รสเผ็ดร้อน หอมกลิ่นใบกะเพราป่า ทานคู่กับไข่ดาวกรอบๆ",
    servings: 1,
    ingredients: [
      "เนื้อไก่หั่นชิ้น 200g",
      "ใบกะเพรา 1 กำมือ",
      "พริกขี้หนูและกระเทียมตำ 1 ช้อนโต๊ะ",
      "น้ำมันหอย 1 ช้อนโต๊ะ",
      "น้ำปลา 1 ช้อนชา",
      "ซีอิ๊วดำ 1/2 ช้อนชา",
      "น้ำตาลทราย 1/2 ช้อนชา",
      "ไข่ไก่ 1 ฟอง"
    ],
    instructions: [
      "ทอดไข่ดาวในน้ำมันร้อนจัดให้ขอบกรอบไข่แดงเยิ้ม ตักขึ้นพักไว้",
      "ตั้งกระทะใส่น้ำมันเล็กน้อย ผัดพริกกระเทียมที่ตำไว้จนหอมฉุน",
      "ใส่เนื้อไก่ลงไป ผัดด้วยไฟแรงจนเนื้อไก่เริ่มสุก",
      "ปรุงรสด้วยน้ำมันหอย น้ำปลา ซีอิ๊วดำ และน้ำตาลทราย ผัดคลุกเคล้า",
      "ใส่ใบกะเพรา ผัดเร็วๆ 5-10 วินาที ปิดไฟแล้วตักราดข้าวสวยร้อนๆ"
    ],
    tags: ["อาหารไทย", "ผัด", "เผ็ด", "จานเดียว"],
    author: "admin",
    authorId: 1,
    rating: 4.8,
    reviews: [
      {
        userId: 2,
        username: "member1",
        rating: 5,
        comment: "เมนูสิ้นคิดที่ไม่เคยเบื่อ ผัดแห้งๆ อร่อยมาก",
      },
    ],
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80",
    emoji: "🍝"
  },
  {
    id: 4,
    title: "ไข่เจียวหมูสับฟูกรอบ",
    description: "ไข่เจียวฟูหนา กรอบนอกนุ่มใน กับหมูสับปรุงรสอย่างดี",
    servings: 2,
    ingredients: [
      "ไข่ไก่ 3 ฟอง",
      "หมูสับ 70g",
      "น้ำปลา 1 ช้อนชา",
      "ซีอิ๊วขาว 1/2 ช้อนชา",
      "มะนาว 1/4 ช้อนชา",
      "น้ำมันพืช สำหรับทอด"
    ],
    instructions: [
      "ตอกไข่ใส่ชาม ตีให้เข้ากันจนขึ้นฟอง",
      "ใส่หมูสับ ปรุงรสด้วยน้ำปลา ซีอิ๊วขาว และบีบน้ำมะนาวเล็กน้อย (ช่วยให้ฟูกรอบ)",
      "ตั้งกระทะใส่น้ำมันปริมาณพอเหมาะ รอน้ำมันร้อนจัดจนมีไอขึ้นเล็กน้อย",
      "เทไข่ลงทอดจากที่สูง ไข่จะฟูพองสวยงาม",
      "รอให้ด้านล่างเหลืองกรอบ แล้วกลับด้าน ทอดจนสุกเหลืองทั่ว",
      "ตักขึ้นพักให้สะเด็ดน้ำมัน พร้อมเสิร์ฟทันที"
    ],
    tags: ["อาหารไทย", "ทอด", "ง่าย", "จานเดียว"],
    author: "admin",
    authorId: 1,
    rating: 4.9,
    reviews: [
      {
        userId: 2,
        username: "member1",
        rating: 5,
        comment: "เทคนิคบีบมะนาวทำให้ไข่ฟูกรอบอร่อยจริงค่ะ!",
      },
    ],
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80",
    emoji: "🍳"
  },
  {
    id: 5,
    title: "แกงเขียวหวานไก่",
    description: "แกงกะทิรสชาติกลมกล่อม หอมพริกแกงเขียวหวานและใบโหระพาสด",
    servings: 3,
    ingredients: [
      "เนื้อไก่หั่นชิ้น 250g",
      "พริกแกงเขียวหวาน 2 ช้อนโต๊ะ",
      "หัวกะทิ 200ml",
      "หางกะทิ 250ml",
      "มะเขือเปราะ 5 ลูก",
      "ใบโหระพา 1 กำมือ",
      "พริกชี้ฟ้าแดง 1 เม็ด",
      "น้ำปลา 2 ช้อนโต๊ะ",
      "น้ำตาลปี๊บ 1 ช้อนโต๊ะ"
    ],
    instructions: [
      "ตั้งหม้อเคี่ยวหัวกะทิกับพริกแกงเขียวหวานจนแตกมันหอมกรุ่น",
      "ใส่เนื้อไก่ลงไปผัดจนตึงและสุกประมาณ 70%",
      "เติมหางกะทิ ต้มด้วยไฟกลางจนเดือด",
      "ใส่มะเขือเปราะผ่าสี่ส่วน ต้มจนมะเขือสุกนิ่ม",
      "ปรุงรสด้วยน้ำปลา และน้ำตาลปี๊บ คนให้ละลาย",
      "ใส่ใบโหระพาและพริกชี้ฟ้าซอย ยกลงจากเตาทันทีเพื่อรักษาความหอม"
    ],
    tags: ["อาหารไทย", "แกง", "เผ็ด", "กะทิ"],
    author: "member1",
    authorId: 2,
    rating: 4.6,
    reviews: [
      {
        userId: 1,
        username: "admin",
        rating: 5,
        comment: "กะทิเข้มข้น หอมอร่อยมาก ทานกับขนมจีนหรือข้าวสวยก็ดี",
      },
    ],
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=800&q=80",
    emoji: "🥥"
  },
  {
    id: 6,
    title: "ยำวุ้นเส้นรวมมิตร",
    description: "ยำวุ้นเส้นรสชาติเปรี้ยว เผ็ด จัดจ้าน ใส่หมูสับและกุ้งลวกสดเด้ง",
    servings: 2,
    ingredients: [
      "วุ้นเส้นแช่น้ำ 100g",
      "หมูสับ 80g",
      "กุ้งสด 4 ตัว",
      "หอมใหญ่ซอย 1/2 ลูก",
      "มะเขือเทศ 1 ลูก",
      "ขึ้นฉ่าย 2 ต้น",
      "น้ำปลา 2 ช้อนโต๊ะ",
      "น้ำมะนาว 3 ช้อนโต๊ะ",
      "น้ำตาลทราย 1 ช้อนโต๊ะ",
      "พริกขี้หนูสวนตำ 1 ช้อนโต๊ะ"
    ],
    instructions: [
      "ลวกวุ้นเส้นให้นุ่มใส ลวกหมูสับและกุ้งให้สุก สะเด็ดน้ำพักไว้",
      "ผสมน้ำปลา น้ำมะนาว น้ำตาลทราย และพริกตำในชามผสม ชิมรสชาติให้เปรี้ยวเผ็ดนำ",
      "ใส่วุ้นเส้น หมูสับ กุ้ง และผักต่างๆ ลงในน้ำยำ",
      "คลุกเคล้าเบาๆ ให้เข้ากันทั่วถึง",
      "ตักใส่จาน โรยหน้าด้วยขึ้นฉ่ายและถั่วลิสงทอด พร้อมเสิร์ฟ"
    ],
    tags: ["อาหารไทย", "ยำ", "เผ็ด", "เบาๆ"],
    author: "admin",
    authorId: 1,
    rating: 4.7,
    reviews: [
      {
        userId: 2,
        username: "member1",
        rating: 4,
        comment: "รสชาติแซ่บจัดจ้านดีค่ะ ไม่อ้วนด้วย",
      },
    ],
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80",
    emoji: "🌶️"
  }
];

const initialCategories = [
  "อาหารไทย",
  "อาหารจีน",
  "อาหารญี่ปุ่น",
  "ของหวาน",
  "เครื่องดื่ม",
  "ผัด",
  "ต้ม",
  "ทอด",
  "ย่าง",
  "ง่าย",
  "ยาก",
  "เผ็ด",
  "หวาน",
  "เปรี้ยว",
  "จานเดียว",
  "ซีฟู้ด"
];

export function RecipeProvider({ children }) {
  const { currentUser } = useAuth();

  const [recipes, setRecipes] = useState(() => {
    try {
      const saved = localStorage.getItem("recipes");
      return saved ? JSON.parse(saved) : initialRecipes;
    } catch {
      return initialRecipes;
    }
  });

  const [categories, setCategories] = useState(() => {
    try {
      const saved = localStorage.getItem("categories");
      return saved ? JSON.parse(saved) : initialCategories;
    } catch {
      return initialCategories;
    }
  });

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("favorites");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem("recipes", JSON.stringify(recipes));
  }, [recipes]);

  useEffect(() => {
    localStorage.setItem("categories", JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addRecipe = (recipeData) => {
    const newRecipe = {
      id: Date.now(),
      servings: 2,
      ...recipeData,
      author: currentUser ? currentUser.username : "Anonymous",
      authorId: currentUser ? currentUser.id : 0,
      rating: 0,
      reviews: [],
    };
    setRecipes((prev) => [newRecipe, ...prev]);
    return newRecipe.id;
  };

  const updateRecipe = (id, recipeData) => {
    setRecipes((prev) =>
      prev.map((recipe) =>
        recipe.id === id ? { ...recipe, ...recipeData } : recipe
      )
    );
  };

  const deleteRecipe = (id) => {
    setRecipes((prev) => prev.filter((recipe) => recipe.id !== id));
    setFavorites((prev) => {
      const updated = {};
      Object.keys(prev).forEach((userId) => {
        updated[userId] = (prev[userId] || []).filter((rId) => rId !== id);
      });
      return updated;
    });
  };

  const addReview = (recipeId, rating, comment) => {
    if (!currentUser) return;
    setRecipes((prev) =>
      prev.map((recipe) => {
        if (recipe.id === recipeId) {
          const newReview = {
            userId: currentUser.id,
            username: currentUser.username,
            rating,
            comment,
            date: new Date().toLocaleDateString('th-TH'),
          };
          const updatedReviews = [
            ...recipe.reviews.filter((r) => r.userId !== currentUser.id),
            newReview,
          ];
          const avgRating =
            updatedReviews.reduce((sum, r) => sum + r.rating, 0) /
            updatedReviews.length;
          return {
            ...recipe,
            reviews: updatedReviews,
            rating: parseFloat(avgRating.toFixed(1)),
          };
        }
        return recipe;
      })
    );
  };

  const toggleFavorite = (recipeId) => {
    if (!currentUser) return;
    const userFavorites = favorites[currentUser.id] || [];
    const isFavorite = userFavorites.includes(recipeId);

    setFavorites((prev) => ({
      ...prev,
      [currentUser.id]: isFavorite
        ? userFavorites.filter((id) => id !== recipeId)
        : [...userFavorites, recipeId],
    }));
  };

  const userFavoritesList = currentUser ? (favorites[currentUser.id] || []) : [];

  return (
    <RecipeContext.Provider
      value={{
        recipes,
        categories,
        setCategories,
        favorites,
        userFavoritesList,
        addRecipe,
        updateRecipe,
        deleteRecipe,
        addReview,
        toggleFavorite,
      }}
    >
      {children}
    </RecipeContext.Provider>
  );
}

export function useRecipes() {
  const context = useContext(RecipeContext);
  if (!context) {
    throw new Error('useRecipes must be used within a RecipeProvider');
  }
  return context;
}
