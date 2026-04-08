export interface Word {
  word: string;
  ipa: string;
  meaning: string;
}

export interface Topic {
  id: string;
  name: string;
  icon: string;
  color: string;
  words: Word[];
}

export const VOCABULARY: Topic[] = [
  {
    id: 'animals',
    name: 'Animals',
    icon: '🐾',
    color: 'bg-orange-400',
    words: [
      { word: "dog", ipa: "/dɒɡ/", meaning: "con chó" },
      { word: "cat", ipa: "/kæt/", meaning: "con mèo" },
      { word: "elephant", ipa: "/ˈelɪfənt/", meaning: "con voi" },
      { word: "tiger", ipa: "/ˈtaɪɡə(r)/", meaning: "con hổ" },
      { word: "lion", ipa: "/ˈlaɪən/", meaning: "con sư tử" },
      { word: "monkey", ipa: "/ˈmʌŋki/", meaning: "con khỉ" },
      { word: "bird", ipa: "/bɜːd/", meaning: "con chim" },
      { word: "fish", ipa: "/fɪʃ/", meaning: "con cá" },
      { word: "duck", ipa: "/dʌk/", meaning: "con vịt" },
      { word: "horse", ipa: "/hɔːs/", meaning: "con ngựa" }
    ]
  },
  {
    id: 'food',
    name: 'Food',
    icon: '🍎',
    color: 'bg-red-400',
    words: [
      { word: "apple", ipa: "/ˈæpl/", meaning: "quả táo" },
      { word: "banana", ipa: "/bəˈnɑːnə/", meaning: "quả chuối" },
      { word: "bread", ipa: "/bred/", meaning: "bánh mì" },
      { word: "rice", ipa: "/raɪs/", meaning: "cơm" },
      { word: "milk", ipa: "/mɪlk/", meaning: "sữa" },
      { word: "egg", ipa: "/eɡ/", meaning: "trứng" },
      { word: "chicken", ipa: "/ˈtʃɪkɪn/", meaning: "thịt gà" },
      { word: "fish", ipa: "/fɪʃ/", meaning: "cá" },
      { word: "cake", ipa: "/keɪk/", meaning: "bánh ngọt" },
      { word: "juice", ipa: "/dʒuːs/", meaning: "nước ép" }
    ]
  },
  {
    id: 'clothes',
    name: 'Clothes',
    icon: '👕',
    color: 'bg-blue-400',
    words: [
      { word: "shirt", ipa: "/ʃɜːt/", meaning: "áo sơ mi" },
      { word: "T-shirt", ipa: "/ˈtiː ʃɜːt/", meaning: "áo thun" },
      { word: "dress", ipa: "/dres/", meaning: "váy" },
      { word: "skirt", ipa: "/skɜːt/", meaning: "váy ngắn" },
      { word: "pants", ipa: "/pænts/", meaning: "quần dài" },
      { word: "shorts", ipa: "/ʃɔːts/", meaning: "quần short" },
      { word: "jacket", ipa: "/ˈdʒækɪt/", meaning: "áo khoác" },
      { word: "hat", ipa: "/hæt/", meaning: "mũ" },
      { word: "shoes", ipa: "/ʃuːz/", meaning: "giày" },
      { word: "socks", ipa: "/sɒks/", meaning: "tất" }
    ]
  },
  {
    id: 'school',
    name: 'School',
    icon: '🎒',
    color: 'bg-purple-400',
    words: [
      { word: "book", ipa: "/bʊk/", meaning: "sách" },
      { word: "pen", ipa: "/pen/", meaning: "bút" },
      { word: "pencil", ipa: "/ˈpensl/", meaning: "bút chì" },
      { word: "eraser", ipa: "/ɪˈreɪzə(r)/", meaning: "cục tẩy" },
      { word: "bag", ipa: "/bæɡ/", meaning: "cặp sách" },
      { word: "desk", ipa: "/desk/", meaning: "bàn học" },
      { word: "chair", ipa: "/tʃeə(r)/", meaning: "ghế" },
      { word: "board", ipa: "/bɔːd/", meaning: "bảng" },
      { word: "teacher", ipa: "/ˈtiːtʃə(r)/", meaning: "giáo viên" },
      { word: "student", ipa: "/ˈstjuːdnt/", meaning: "học sinh" }
    ]
  },
  {
    id: 'family',
    name: 'Family',
    icon: '👨‍👩‍👧‍👦',
    color: 'bg-pink-400',
    words: [
      { word: "father", ipa: "/ˈfɑːðə(r)/", meaning: "bố" },
      { word: "mother", ipa: "/ˈmʌðə(r)/", meaning: "mẹ" },
      { word: "brother", ipa: "/ˈbrʌðə(r)/", meaning: "anh/em trai" },
      { word: "sister", ipa: "/ˈsɪstə(r)/", meaning: "chị/em gái" },
      { word: "grandfather", ipa: "/ˈɡrænfɑːðə(r)/", meaning: "ông" },
      { word: "grandmother", ipa: "/ˈɡrænmʌðə(r)/", meaning: "bà" },
      { word: "uncle", ipa: "/ˈʌŋkl/", meaning: "chú/cậu" },
      { word: "aunt", ipa: "/ɑːnt/", meaning: "cô/dì" },
      { word: "cousin", ipa: "/ˈkʌzn/", meaning: "anh/chị/em họ" },
      { word: "baby", ipa: "/ˈbeɪbi/", meaning: "em bé" }
    ]
  },
  {
    id: 'body',
    name: 'Body',
    icon: '💪',
    color: 'bg-yellow-400',
    words: [
      { word: "head", ipa: "/hed/", meaning: "đầu" },
      { word: "eye", ipa: "/aɪ/", meaning: "mắt" },
      { word: "ear", ipa: "/ɪə(r)/", meaning: "tai" },
      { word: "nose", ipa: "/nəʊz/", meaning: "mũi" },
      { word: "mouth", ipa: "/maʊθ/", meaning: "miệng" },
      { word: "hand", ipa: "/hænd/", meaning: "tay" },
      { word: "arm", ipa: "/ɑːm/", meaning: "cánh tay" },
      { word: "leg", ipa: "/leɡ/", meaning: "chân" },
      { word: "foot", ipa: "/fʊt/", meaning: "bàn chân" },
      { word: "hair", ipa: "/heə(r)/", meaning: "tóc" }
    ]
  },
  {
    id: 'jobs',
    name: 'Jobs',
    icon: '👨‍⚕️',
    color: 'bg-emerald-400',
    words: [
      { word: "doctor", ipa: "/ˈdɒktə(r)/", meaning: "bác sĩ" },
      { word: "teacher", ipa: "/ˈtiːtʃə(r)/", meaning: "giáo viên" },
      { word: "farmer", ipa: "/ˈfɑːmə(r)/", meaning: "nông dân" },
      { word: "police", ipa: "/pəˈliːs/", meaning: "cảnh sát" },
      { word: "driver", ipa: "/ˈdraɪvə(r)/", meaning: "tài xế" },
      { word: "cook", ipa: "/kʊk/", meaning: "đầu bếp" },
      { word: "nurse", ipa: "/nɜːs/", meaning: "y tá" },
      { word: "pilot", ipa: "/ˈpaɪlət/", meaning: "phi công" },
      { word: "engineer", ipa: "/ˌendʒɪˈnɪə(r)/", meaning: "kỹ sư" },
      { word: "artist", ipa: "/ˈɑːtɪst/", meaning: "nghệ sĩ" }
    ]
  },
  {
    id: 'places',
    name: 'Places',
    icon: '🏘️',
    color: 'bg-cyan-400',
    words: [
      { word: "school", ipa: "/skuːl/", meaning: "trường học" },
      { word: "hospital", ipa: "/ˈhɒspɪtl/", meaning: "bệnh viện" },
      { word: "park", ipa: "/pɑːk/", meaning: "công viên" },
      { word: "zoo", ipa: "/zuː/", meaning: "sở thú" },
      { word: "market", ipa: "/ˈmɑːkɪt/", meaning: "chợ" },
      { word: "supermarket", ipa: "/ˈsuːpəmɑːkɪt/", meaning: "siêu thị" },
      { word: "restaurant", ipa: "/ˈrestrɒnt/", meaning: "nhà hàng" },
      { word: "cinema", ipa: "/ˈsɪnəmə/", meaning: "rạp phim" },
      { word: "beach", ipa: "/biːtʃ/", meaning: "bãi biển" },
      { word: "home", ipa: "/həʊm/", meaning: "nhà" }
    ]
  },
  {
    id: 'sports',
    name: 'Sports',
    icon: '⚽',
    color: 'bg-indigo-400',
    words: [
      { word: "football", ipa: "/ˈfʊtbɔːl/", meaning: "bóng đá" },
      { word: "basketball", ipa: "/ˈbɑːskɪtbɔːl/", meaning: "bóng rổ" },
      { word: "tennis", ipa: "/ˈtenɪs/", meaning: "quần vợt" },
      { word: "badminton", ipa: "/ˈbædmɪntən/", meaning: "cầu lông" },
      { word: "swimming", ipa: "/ˈswɪmɪŋ/", meaning: "bơi lội" },
      { word: "running", ipa: "/ˈrʌnɪŋ/", meaning: "chạy bộ" },
      { word: "cycling", ipa: "/ˈsaɪklɪŋ/", meaning: "đạp xe" },
      { word: "volleyball", ipa: "/ˈvɒlibɔːl/", meaning: "bóng chuyền" },
      { word: "table tennis", ipa: "/ˈteɪbl tenɪs/", meaning: "bóng bàn" },
      { word: "baseball", ipa: "/ˈbeɪsbɔːl/", meaning: "bóng chày" }
    ]
  },
  {
    id: 'activities',
    name: 'Daily Activities',
    icon: '⏰',
    color: 'bg-rose-400',
    words: [
      { word: "wake up", ipa: "/weɪk ʌp/", meaning: "thức dậy" },
      { word: "brush teeth", ipa: "/brʌʃ tiːθ/", meaning: "đánh răng" },
      { word: "have breakfast", ipa: "/hæv ˈbrekfəst/", meaning: "ăn sáng" },
      { word: "go to school", ipa: "/ɡəʊ tuː skuːl/", meaning: "đi học" },
      { word: "study", ipa: "/ˈstʌdi/", meaning: "học bài" },
      { word: "play games", ipa: "/pleɪ ɡeɪmz/", meaning: "chơi game" },
      { word: "watch TV", ipa: "/wɒtʃ tiːviː/", meaning: "xem TV" },
      { word: "do homework", ipa: "/duː ˈhəʊmwɜːk/", meaning: "làm bài tập" },
      { word: "have dinner", ipa: "/hæv ˈdɪnə(r)/", meaning: "ăn tối" },
      { word: "go to bed", ipa: "/ɡəʊ tuː bed/", meaning: "đi ngủ" }
    ]
  }
];
