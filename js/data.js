// =========================================================================
// data.js - Saytdagi asosiy ma'lumotlar bazasi (Dastlabki holat uechun)
// =========================================================================

const initialNews = [
    {
        id: 1,
        title: "Yangi O'quv Yili Boshlandi",
        date: "2023-09-04",
        image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        content: "Maktabimizda yangi o'quv yili tantanali ravishda boshlandi. Barcha o'quvchi va o'qituvchilarga zafarlar tilaymiz!"
    },
    {
        id: 2,
        title: "Sport Musobaqasi G'oliblari",
        date: "2023-10-15",
        image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        content: "Tuman miqyosida o'tkazilgan sport musobaqasida maktabimiz o'quvchilari faxrli 1-o'rinni egallashdi. Barchani g'alaba bilan qutlaymiz."
    },
    {
        id: 3,
        title: "Kuzgi Ta'til Boshlanishi",
        date: "2023-11-01",
        image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        content: "Barcha o'quvchilar uchun 4-noyabrdan kuzgi ta'til boshlanadi. Ta'til 10-noyabrgacha davom etadi. Ta'tilni maroqli o'tkazing!"
    }
];

const teachers = [
    {
        id: 1,
        name: "Abdullayeva M.",
        subject: "Matematika",
        experience: "15 yil",
        icon: "fa-calculator"
    },
    {
        id: 2,
        name: "Karimov D.",
        subject: "Fizika",
        experience: "10 yil",
        icon: "fa-atom"
    },
    {
        id: 3,
        name: "Nazarova S.",
        subject: "Ingliz tili",
        experience: "8 yil",
        icon: "fa-language"
    },
    {
        id: 4,
        name: "Toshmatov O.",
        subject: "Jismoniy tarbiya",
        experience: "12 yil",
        icon: "fa-running"
    },
    {
        id: 5,
        name: "Umarova L.",
        subject: "Kimyo",
        experience: "20 yil",
        icon: "fa-flask"
    },
    {
        id: 6,
        name: "Rasulov J.",
        subject: "Informatika",
        experience: "5 yil",
        icon: "fa-laptop-code"
    },
    {
        id: 7,
        name: "Xoliqova N.",
        subject: "Ona tili",
        experience: "18 yil",
        icon: "fa-book"
    },
    {
        id: 8,
        name: "Yusupov Q.",
        subject: "Tarix",
        experience: "14 yil",
        icon: "fa-landmark"
    }
];

const schedules = {
    "1-A": {
        "Dushanba": [{ subject: "Ona tili", time: "08:00 - 08:45" }, { subject: "Matematika", time: "08:50 - 09:35" }],
        "Seshanba": [{ subject: "Alifbe", time: "08:00 - 08:45" }, { subject: "Rasm", time: "08:50 - 09:35" }],
        "Chorshanba": [{ subject: "Ona tili", time: "08:00 - 08:45" }, { subject: "Matematika", time: "08:50 - 09:35" }],
        "Payshanba": [{ subject: "Tabiat", time: "08:00 - 08:45" }, { subject: "Musiqa", time: "08:50 - 09:35" }],
        "Juma": [{ subject: "Odobnoma", time: "08:00 - 08:45" }, { subject: "Jismoniy tarbiya", time: "08:50 - 09:35" }],
        "Shanba": [{ subject: "Sinf soati", time: "08:00 - 08:45" }]
    },  "1-B": {
        "Dushanba": [{ subject: "Ona tili", time: "08:00 - 08:45" }, { subject: "Matematika", time: "08:50 - 09:35" }],
        "Seshanba": [{ subject: "Alifbe", time: "08:00 - 08:45" }, { subject: "Rasm", time: "08:50 - 09:35" }],
        "Chorshanba": [{ subject: "Ona tili", time: "08:00 - 08:45" }, { subject: "Matematika", time: "08:50 - 09:35" }],
        "Payshanba": [{ subject: "Tabiat", time: "08:00 - 08:45" }, { subject: "Musiqa", time: "08:50 - 09:35" }],
        "Juma": [{ subject: "Odobnoma", time: "08:00 - 08:45" }, { subject: "Jismoniy tarbiya", time: "08:50 - 09:35" }],
        "Shanba": [{ subject: "Sinf soati", time: "08:00 - 08:45" }]
    },  "2-A": {
        "Dushanba": [{ subject: "Ona tili", time: "08:00 - 08:45" }, { subject: "Matematika", time: "08:50 - 09:35" }],
        "Seshanba": [{ subject: "Alifbe", time: "08:00 - 08:45" }, { subject: "Rasm", time: "08:50 - 09:35" }],
        "Chorshanba": [{ subject: "Ona tili", time: "08:00 - 08:45" }, { subject: "Matematika", time: "08:50 - 09:35" }],
        "Payshanba": [{ subject: "Tabiat", time: "08:00 - 08:45" }, { subject: "Musiqa", time: "08:50 - 09:35" }],
        "Juma": [{ subject: "Odobnoma", time: "08:00 - 08:45" }, { subject: "Jismoniy tarbiya", time: "08:50 - 09:35" }],
        "Shanba": [{ subject: "Sinf soati", time: "08:00 - 08:45" }]
    },  "2-B": {
        "Dushanba": [{ subject: "Ona tili", time: "08:00 - 08:45" }, { subject: "Matematika", time: "08:50 - 09:35" }],
        "Seshanba": [{ subject: "Alifbe", time: "08:00 - 08:45" }, { subject: "Rasm", time: "08:50 - 09:35" }],
        "Chorshanba": [{ subject: "Ona tili", time: "08:00 - 08:45" }, { subject: "Matematika", time: "08:50 - 09:35" }],
        "Payshanba": [{ subject: "Tabiat", time: "08:00 - 08:45" }, { subject: "Musiqa", time: "08:50 - 09:35" }],
        "Juma": [{ subject: "Odobnoma", time: "08:00 - 08:45" }, { subject: "Jismoniy tarbiya", time: "08:50 - 09:35" }],
        "Shanba": [{ subject: "Sinf soati", time: "08:00 - 08:45" }]
    },  "3-A": {
        "Dushanba": [{ subject: "Ona tili", time: "08:00 - 08:45" }, { subject: "Matematika", time: "08:50 - 09:35" }],
        "Seshanba": [{ subject: "Alifbe", time: "08:00 - 08:45" }, { subject: "Rasm", time: "08:50 - 09:35" }],
        "Chorshanba": [{ subject: "Ona tili", time: "08:00 - 08:45" }, { subject: "Matematika", time: "08:50 - 09:35" }],
        "Payshanba": [{ subject: "Tabiat", time: "08:00 - 08:45" }, { subject: "Musiqa", time: "08:50 - 09:35" }],
        "Juma": [{ subject: "Odobnoma", time: "08:00 - 08:45" }, { subject: "Jismoniy tarbiya", time: "08:50 - 09:35" }],
        "Shanba": [{ subject: "Sinf soati", time: "08:00 - 08:45" }]
    },  "3-B": {
        "Dushanba": [{ subject: "Ona tili", time: "08:00 - 08:45" }, { subject: "Matematika", time: "08:50 - 09:35" }],
        "Seshanba": [{ subject: "Alifbe", time: "08:00 - 08:45" }, { subject: "Rasm", time: "08:50 - 09:35" }],
        "Chorshanba": [{ subject: "Ona tili", time: "08:00 - 08:45" }, { subject: "Matematika", time: "08:50 - 09:35" }],
        "Payshanba": [{ subject: "Tabiat", time: "08:00 - 08:45" }, { subject: "Musiqa", time: "08:50 - 09:35" }],
        "Juma": [{ subject: "Odobnoma", time: "08:00 - 08:45" }, { subject: "Jismoniy tarbiya", time: "08:50 - 09:35" }],
        "Shanba": [{ subject: "Sinf soati", time: "08:00 - 08:45" }]
    },  "4-A": {
        "Dushanba": [{ subject: "Ona tili", time: "08:00 - 08:45" }, { subject: "Matematika", time: "08:50 - 09:35" }],
        "Seshanba": [{ subject: "Alifbe", time: "08:00 - 08:45" }, { subject: "Rasm", time: "08:50 - 09:35" }],
        "Chorshanba": [{ subject: "Ona tili", time: "08:00 - 08:45" }, { subject: "Matematika", time: "08:50 - 09:35" }],
        "Payshanba": [{ subject: "Tabiat", time: "08:00 - 08:45" }, { subject: "Musiqa", time: "08:50 - 09:35" }],
        "Juma": [{ subject: "Odobnoma", time: "08:00 - 08:45" }, { subject: "Jismoniy tarbiya", time: "08:50 - 09:35" }],
        "Shanba": [{ subject: "Sinf soati", time: "08:00 - 08:45" }]
    },  "4-B": {
        "Dushanba": [{ subject: "Ona tili", time: "08:00 - 08:45" }, { subject: "Matematika", time: "08:50 - 09:35" }],
        "Seshanba": [{ subject: "Alifbe", time: "08:00 - 08:45" }, { subject: "Rasm", time: "08:50 - 09:35" }],
        "Chorshanba": [{ subject: "Ona tili", time: "08:00 - 08:45" }, { subject: "Matematika", time: "08:50 - 09:35" }],
        "Payshanba": [{ subject: "Tabiat", time: "08:00 - 08:45" }, { subject: "Musiqa", time: "08:50 - 09:35" }],
        "Juma": [{ subject: "Odobnoma", time: "08:00 - 08:45" }, { subject: "Jismoniy tarbiya", time: "08:50 - 09:35" }],
        "Shanba": [{ subject: "Sinf soati", time: "08:00 - 08:45" }]
    },
    "5-A": {
        "Dushanba": [
            { subject: "Ona tili", time: "08:00 - 08:45" },
            { subject: "Rus tili", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Informatika", time: "10:35 - 11:20" },
            { subject: "Texnologiya", time: "11:25 - 12:10" },
          
        ],
        "Seshanba": [
            { subject: "Matematika", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Tarix", time: "09:40 - 10:25" },
            { subject: "Geografiya", time: "10:35 - 11:20" },
            { subject: "Biologiya", time: "11:25 - 12:10" },
            { subject: "Rus tili", time: "12:15 - 13:00" }
        ],
        "Chorshanba": [
            { subject: "Ingliz tili", time: "08:00 - 08:45" },
            { subject: "Ona tili", time: "08:50 - 09:35" },
            { subject: "Kimyo", time: "09:40 - 10:25" },
            { subject: "Algebra", time: "10:35 - 11:20" },
            { subject: "Huquq", time: "11:25 - 12:10" },
            { subject: "Chizmachilik", time: "12:15 - 13:00" }
        ],
        "Payshanba": [
            { subject: "Geometriya", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Adabiyot", time: "09:40 - 10:25" },
            { subject: "Biologiya", time: "10:35 - 11:20" },
            { subject: "Texnologiya", time: "11:25 - 12:10" },
            { subject: "Musiqa", time: "12:15 - 13:00" }
        ],
        "Juma": [
            { subject: "Tarix", time: "08:00 - 08:45" },
            { subject: "Ingliz tili", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Ona tili", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Tarbiya", time: "12:15 - 13:00" }
        ],
        "Shanba": [
            { subject: "Ona tili", time: "08:00 - 08:45" },
            { subject: "Informatika", time: "08:50 - 09:35" },
            { subject: "Tarbiya", time: "09:40 - 10:25" },
            { subject: "Kimyo", time: "10:35 - 11:20" }
        ]
    },
    "5-B": {
        "Dushanba": [
            { subject: "Ona tili", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Informatika", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Ingliz tili", time: "12:15 - 13:00" }
        ],
        "Seshanba": [
            { subject: "Matematika", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Tarix", time: "09:40 - 10:25" },
            { subject: "Geografiya", time: "10:35 - 11:20" },
            { subject: "Biologiya", time: "11:25 - 12:10" },
            { subject: "Rus tili", time: "12:15 - 13:00" }
        ],
        "Chorshanba": [
            { subject: "Ingliz tili", time: "08:00 - 08:45" },
            { subject: "Ona tili", time: "08:50 - 09:35" },
            { subject: "Kimyo", time: "09:40 - 10:25" },
            { subject: "Algebra", time: "10:35 - 11:20" },
            { subject: "Huquq", time: "11:25 - 12:10" },
            { subject: "Chizmachilik", time: "12:15 - 13:00" }
        ],
        "Payshanba": [
            { subject: "Geometriya", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Adabiyot", time: "09:40 - 10:25" },
            { subject: "Biologiya", time: "10:35 - 11:20" },
            { subject: "Texnologiya", time: "11:25 - 12:10" },
            { subject: "Musiqa", time: "12:15 - 13:00" }
        ],
        "Juma": [
            { subject: "Tarix", time: "08:00 - 08:45" },
            { subject: "Ingliz tili", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Ona tili", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Tarbiya", time: "12:15 - 13:00" }
        ],
        "Shanba": [
            { subject: "CHQBT", time: "08:00 - 08:45" },
            { subject: "Informatika", time: "08:50 - 09:35" },
            { subject: "Geografiya", time: "09:40 - 10:25" },
            { subject: "Kimyo", time: "10:35 - 11:20" }
        ]},
        "6-A": {
        "Dushanba": [
            { subject: "Ona tili", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Informatika", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Rus tili", time: "12:15 - 13:00" }
        ],
        "Seshanba": [
            { subject: "Geometriya", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Tarix", time: "09:40 - 10:25" },
            { subject: "Geografiya", time: "10:35 - 11:20" },
            { subject: "Biologiya", time: "11:25 - 12:10" },
            { subject: "Rus tili", time: "12:15 - 13:00" }
        ],
        "Chorshanba": [
            { subject: "Ingliz tili", time: "08:00 - 08:45" },
            { subject: "Ona tili", time: "08:50 - 09:35" },
            { subject: "Kimyo", time: "09:40 - 10:25" },
            { subject: "Algebra", time: "10:35 - 11:20" },
            { subject: "Huquq", time: "11:25 - 12:10" },
            { subject: "Chizmachilik", time: "12:15 - 13:00" }
        ],
        "Payshanba": [
            { subject: "Geometriya", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Adabiyot", time: "09:40 - 10:25" },
            { subject: "Biologiya", time: "10:35 - 11:20" },
            { subject: "Texnologiya", time: "11:25 - 12:10" },
            { subject: "Musiqa", time: "12:15 - 13:00" }
        ],
        "Juma": [
            { subject: "Tarix", time: "08:00 - 08:45" },
            { subject: "Ingliz tili", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Ona tili", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Tarbiya", time: "12:15 - 13:00" }
        ],
        "Shanba": [
            { subject: "CHQBT", time: "08:00 - 08:45" },
            { subject: "Informatika", time: "08:50 - 09:35" },
            { subject: "Geografiya", time: "09:40 - 10:25" },
            { subject: "Kimyo", time: "10:35 - 11:20" }
        ]},
        "6-B": {
        "Dushanba": [
            { subject: "Ona tili", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Informatika", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Ingliz tili", time: "12:15 - 13:00" }
        ],
        "Seshanba": [
            { subject: "Matematika", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Tarix", time: "09:40 - 10:25" },
            { subject: "Geografiya", time: "10:35 - 11:20" },
            { subject: "Biologiya", time: "11:25 - 12:10" },
            { subject: "Ingliz tili", time: "12:15 - 13:00" }
        ],
        "Chorshanba": [
            { subject: "Ingliz tili", time: "08:00 - 08:45" },
            { subject: "Ona tili", time: "08:50 - 09:35" },
            { subject: "Kimyo", time: "09:40 - 10:25" },
            { subject: "Algebra", time: "10:35 - 11:20" },
            { subject: "Tarbiya", time: "11:25 - 12:10" },
            { subject: "Chizmachilik", time: "12:15 - 13:00" }
        ],
        "Payshanba": [
            { subject: "Geografiya", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Adabiyot", time: "09:40 - 10:25" },
            { subject: "Biologiya", time: "10:35 - 11:20" },
            { subject: "Texnologiya", time: "11:25 - 12:10" },
            { subject: "Musiqa", time: "12:15 - 13:00" }
        ],
        "Juma": [
            { subject: "Tarix", time: "08:00 - 08:45" },
            { subject: "Ingliz tili", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Ona tili", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Huquq", time: "12:15 - 13:00" }
        ],
        "Shanba": [
            { subject: "CHQBT", time: "08:00 - 08:45" },
            { subject: "Informatika", time: "08:50 - 09:35" },
            { subject: "Geometriya", time: "09:40 - 10:25" },
            { subject: "Kimyo", time: "10:35 - 11:20" }
        ]},
        "7-A": {
        "Dushanba": [
            { subject: "Ona tili", time: "08:00 - 08:45" },
            { subject: "Huquq", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Informatika", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Ingliz tili", time: "12:15 - 13:00" }
        ],
        "Seshanba": [
            { subject: "Matematika", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Tarix", time: "09:40 - 10:25" },
            { subject: "Geografiya", time: "10:35 - 11:20" },
            { subject: "Biologiya", time: "11:25 - 12:10" },
            { subject: "Rus tili", time: "12:15 - 13:00" }
        ],
        "Chorshanba": [
            { subject: "Ingliz tili", time: "08:00 - 08:45" },
            { subject: "Ona tili", time: "08:50 - 09:35" },
            { subject: "Kimyo", time: "09:40 - 10:25" },
            { subject: "Algebra", time: "10:35 - 11:20" },
            { subject: "Fizika", time: "11:25 - 12:10" },
            { subject: "Texnologiya", time: "12:15 - 13:00" }
        ],
        "Payshanba": [
            { subject: "Geometriya", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Ona tili", time: "09:40 - 10:25" },
            { subject: "Biologiya", time: "10:35 - 11:20" },
            { subject: "Chizmachilik", time: "11:25 - 12:10" },
            { subject: "Musiqa", time: "12:15 - 13:00" }
        ],
        "Juma": [
            { subject: "Tarix", time: "08:00 - 08:45" },
            { subject: "Ingliz tili", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Adabiyot", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Tarbiya", time: "12:15 - 13:00" }
        ],
        "Shanba": [
            { subject: "CHQBT", time: "08:00 - 08:45" },
            { subject: "Informatika", time: "08:50 - 09:35" },
            { subject: "Geografiya", time: "09:40 - 10:25" },
            { subject: "Kimyo", time: "10:35 - 11:20" }
        ]},
        "7-B": {
        "Dushanba": [
            { subject: "O'zbekiston tarixi", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Ona tili", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Ingliz tili", time: "12:15 - 13:00" }
        ],
        "Seshanba": [
            { subject: "Geometriya", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Tarix", time: "09:40 - 10:25" },
            { subject: "Geografiya", time: "10:35 - 11:20" },
            { subject: "Biologiya", time: "11:25 - 12:10" },
            { subject: "Rus tili", time: "12:15 - 13:00" }
        ],
        "Chorshanba": [
            { subject: "Ingliz tili", time: "08:00 - 08:45" },
            { subject: "Ona tili", time: "08:50 - 09:35" },
            { subject: "Algebra", time: "09:40 - 10:25" },
            { subject: "Kimyo", time: "10:35 - 11:20" },
            { subject: "Huquq", time: "11:25 - 12:10" },
            { subject: "Chizmachilik", time: "12:15 - 13:00" }
        ],
        "Payshanba": [
            { subject: "Algebra", time: "08:00 - 08:45" },
            { subject: "Musiqa", time: "08:50 - 09:35" },
            { subject: "Adabiyot", time: "09:40 - 10:25" },
            { subject: "Biologiya", time: "10:35 - 11:20" },
            { subject: "Texnologiya", time: "11:25 - 12:10" },
            { subject: "Fizika", time: "12:15 - 13:00" }
        ],
        "Juma": [
            { subject: "Jahon Tarix", time: "08:00 - 08:45" },
            { subject: "Ingliz tili", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Ona tili", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Tarbiya", time: "12:15 - 13:00" }
        ],
        "Shanba": [
            { subject: "CHQBT", time: "08:00 - 08:45" },
            { subject: "Informatika", time: "08:50 - 09:35" },
            { subject: "Geografiya", time: "09:40 - 10:25" },
            { subject: "Kimyo", time: "10:35 - 11:20" }
        ]},
        "8-A": {
        "Dushanba": [
            { subject: "Ona tili", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Matematika", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Musiqa", time: "12:15 - 13:00" }
        ],
        "Seshanba": [
            { subject: "Matematika", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Tarix", time: "09:40 - 10:25" },
            { subject: "Geografiya", time: "10:35 - 11:20" },
            { subject: "Biologiya", time: "11:25 - 12:10" },
            { subject: "Musiqa", time: "12:15 - 13:00" }
        ],
        "Chorshanba": [
            { subject: "Ingliz tili", time: "08:00 - 08:45" },
            { subject: "Ona tili", time: "08:50 - 09:35" },
            { subject: "Kimyo", time: "09:40 - 10:25" },
            { subject: "Algebra", time: "10:35 - 11:20" },
            { subject: "Huquq", time: "11:25 - 12:10" },
            { subject: "Chizmachilik", time: "12:15 - 13:00" }
        ],
        "Payshanba": [
            { subject: "Geometriya", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Adabiyot", time: "09:40 - 10:25" },
            { subject: "Biologiya", time: "10:35 - 11:20" },
            { subject: "Texnologiya", time: "11:25 - 12:10" },
            { subject: "Rus tili", time: "12:15 - 13:00" }
        ],
        "Juma": [
            { subject: "O'zbekistonTarix", time: "08:00 - 08:45" },
            { subject: "Ingliz tili", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Ona tili", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Tarbiya", time: "12:15 - 13:00" }
        ],
        "Shanba": [
            { subject: "Kimyo", time: "08:00 - 08:45" },
            { subject: "Informatika", time: "08:50 - 09:35" },
            { subject: "Geometriya", time: "09:40 - 10:25" },
            { subject: "CHQBT", time: "10:35 - 11:20" }
        ]},
        "8-B": {
        "Dushanba": [
            { subject: "Ona tili", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Informatika", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Ingliz tili", time: "12:15 - 13:00" }
        ],
        "Seshanba": [
            { subject: "Matematika", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Tarix", time: "09:40 - 10:25" },
            { subject: "Geografiya", time: "10:35 - 11:20" },
            { subject: "Biologiya", time: "11:25 - 12:10" },
            { subject: "Rus tili", time: "12:15 - 13:00" }
        ],
        "Chorshanba": [
            { subject: "Ingliz tili", time: "08:00 - 08:45" },
            { subject: "Ona tili", time: "08:50 - 09:35" },
            { subject: "Kimyo", time: "09:40 - 10:25" },
            { subject: "Algebra", time: "10:35 - 11:20" },
            { subject: "Huquq", time: "11:25 - 12:10" },
            { subject: "Chizmachilik", time: "12:15 - 13:00" }
        ],
        "Payshanba": [
            { subject: "Geometriya", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Adabiyot", time: "09:40 - 10:25" },
            { subject: "Biologiya", time: "10:35 - 11:20" },
            { subject: "Texnologiya", time: "11:25 - 12:10" },
            { subject: "Musiqa", time: "12:15 - 13:00" }
        ],
        "Juma": [
            { subject: "Tarix", time: "08:00 - 08:45" },
            { subject: "Ingliz tili", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Ona tili", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Tarbiya", time: "12:15 - 13:00" }
        ],
        "Shanba": [
            { subject: "CHQBT", time: "08:00 - 08:45" },
            { subject: "Informatika", time: "08:50 - 09:35" },
            { subject: "Geografiya", time: "09:40 - 10:25" },
            { subject: "Kimyo", time: "10:35 - 11:20" }
        ]},
        "9-A": {
        "Dushanba": [
            { subject: "Ona tili", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Informatika", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Ingliz tili", time: "12:15 - 13:00" }
        ],
        "Seshanba": [
            { subject: "Matematika", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Tarix", time: "09:40 - 10:25" },
            { subject: "Geografiya", time: "10:35 - 11:20" },
            { subject: "Kimyo", time: "11:25 - 12:10" },
            { subject: "Rus tili", time: "12:15 - 13:00" }
        ],
        "Chorshanba": [
            { subject: "Ingliz tili", time: "08:00 - 08:45" },
            { subject: "Ona tili", time: "08:50 - 09:35" },
            { subject: "Biologiya", time: "09:40 - 10:25" },
            { subject: "Algebra", time: "10:35 - 11:20" },
            { subject: "Huquq", time: "11:25 - 12:10" },
            { subject: "Chizmachilik", time: "12:15 - 13:00" }
        ],
        "Payshanba": [
            { subject: "Geometriya", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Adabiyot", time: "09:40 - 10:25" },
            { subject: "Biologiya", time: "10:35 - 11:20" },
            { subject: "Texnologiya", time: "11:25 - 12:10" },
            { subject: "Musiqa", time: "12:15 - 13:00" }
        ],
        "Juma": [
            { subject: "Tarix", time: "08:00 - 08:45" },
            { subject: "Ingliz tili", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Ona tili", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Tarbiya", time: "12:15 - 13:00" }
        ],
        "Shanba": [
            { subject: "CHQBT", time: "08:00 - 08:45" },
            { subject: "Informatika", time: "08:50 - 09:35" },
            { subject: "Geografiya", time: "09:40 - 10:25" },
            { subject: "Kimyo", time: "10:35 - 11:20" }
        ]},   "9-B": {
        "Dushanba": [
            { subject: "Ona tili", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Informatika", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Ingliz tili", time: "12:15 - 13:00" }
        ],
        "Seshanba": [
            { subject: "Matematika", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Tarix", time: "09:40 - 10:25" },
            { subject: "Geografiya", time: "10:35 - 11:20" },
            { subject: "Biologiya", time: "11:25 - 12:10" },
            { subject: "Rus tili", time: "12:15 - 13:00" }
        ],
        "Chorshanba": [
            { subject: "Ingliz tili", time: "08:00 - 08:45" },
            { subject: "Ona tili", time: "08:50 - 09:35" },
            { subject: "Kimyo", time: "09:40 - 10:25" },
            { subject: "Algebra", time: "10:35 - 11:20" },
            { subject: "Huquq", time: "11:25 - 12:10" },
            { subject: "Biologiya", time: "12:15 - 13:00" }
        ],
        "Payshanba": [
            { subject: "Geometriya", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Adabiyot", time: "09:40 - 10:25" },
            { subject: "Biologiya", time: "10:35 - 11:20" },
            { subject: "Texnologiya", time: "11:25 - 12:10" },
            { subject: "Musiqa", time: "12:15 - 13:00" }
        ],
        "Juma": [
            { subject: "Tarix", time: "08:00 - 08:45" },
            { subject: "Ingliz tili", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Ona tili", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Tarbiya", time: "12:15 - 13:00" }
        ],
        "Shanba": [
            { subject: "CHQBT", time: "08:00 - 08:45" },
            { subject: "Informatika", time: "08:50 - 09:35" },
            { subject: "Geografiya", time: "09:40 - 10:25" },
            { subject: "Kimyo", time: "10:35 - 11:20" }
        ]},   "10-A": {
        "Dushanba": [
            { subject: "Ona tili", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Informatika", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Ingliz tili", time: "12:15 - 13:00" }
        ],
        "Seshanba": [
            { subject: "Matematika", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Tarix", time: "09:40 - 10:25" },
            { subject: "Geografiya", time: "10:35 - 11:20" },
            { subject: "Biologiya", time: "11:25 - 12:10" },
            { subject: "Rus tili", time: "12:15 - 13:00" }
        ],
        "Chorshanba": [
            { subject: "Ingliz tili", time: "08:00 - 08:45" },
            { subject: "Ona tili", time: "08:50 - 09:35" },
            { subject: "Kimyo", time: "09:40 - 10:25" },
            { subject: "Algebra", time: "10:35 - 11:20" },
            { subject: "Huquq", time: "11:25 - 12:10" },
            { subject: "Chizmachilik", time: "12:15 - 13:00" }
        ],
        "Payshanba": [
            { subject: "Geometriya", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Adabiyot", time: "09:40 - 10:25" },
            { subject: "Biologiya", time: "10:35 - 11:20" },
            { subject: "Texnologiya", time: "11:25 - 12:10" },
            { subject: "Musiqa", time: "12:15 - 13:00" }
        ],
        "Juma": [
            { subject: "Tarix", time: "08:00 - 08:45" },
            { subject: "Ingliz tili", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Ona tili", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Tarbiya", time: "12:15 - 13:00" }
        ],
        "Shanba": [
            { subject: "CHQBT", time: "08:00 - 08:45" },
            { subject: "Informatika", time: "08:50 - 09:35" },
            { subject: "Geografiya", time: "09:40 - 10:25" },
            { subject: "Kimyo", time: "10:35 - 11:20" }
        ]},   "10-B": {
        "Dushanba": [
            { subject: "Ona tili", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Informatika", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Ingliz tili", time: "12:15 - 13:00" }
        ],
        "Seshanba": [
            { subject: "Matematika", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Tarix", time: "09:40 - 10:25" },
            { subject: "Geografiya", time: "10:35 - 11:20" },
            { subject: "Biologiya", time: "11:25 - 12:10" },
            { subject: "Rus tili", time: "12:15 - 13:00" }
        ],
        "Chorshanba": [
            { subject: "Ingliz tili", time: "08:00 - 08:45" },
            { subject: "Ona tili", time: "08:50 - 09:35" },
            { subject: "Kimyo", time: "09:40 - 10:25" },
            { subject: "Algebra", time: "10:35 - 11:20" },
            { subject: "Huquq", time: "11:25 - 12:10" },
            { subject: "Chizmachilik", time: "12:15 - 13:00" }
        ],
        "Payshanba": [
            { subject: "Geometriya", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Adabiyot", time: "09:40 - 10:25" },
            { subject: "Biologiya", time: "10:35 - 11:20" },
            { subject: "Texnologiya", time: "11:25 - 12:10" },
            { subject: "Musiqa", time: "12:15 - 13:00" }
        ],
        "Juma": [
            { subject: "Tarix", time: "08:00 - 08:45" },
            { subject: "Ingliz tili", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Ona tili", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Tarbiya", time: "12:15 - 13:00" }
        ],
        "Shanba": [
            { subject: "CHQBT", time: "08:00 - 08:45" },
            { subject: "Informatika", time: "08:50 - 09:35" },
            { subject: "Geografiya", time: "09:40 - 10:25" },
            { subject: "Kimyo", time: "10:35 - 11:20" }
        ]},   "11-A": {
        "Dushanba": [
            { subject: "Ona tili", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Informatika", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Ingliz tili", time: "12:15 - 13:00" }
        ],
        "Seshanba": [
            { subject: "Matematika", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Tarix", time: "09:40 - 10:25" },
            { subject: "Geografiya", time: "10:35 - 11:20" },
            { subject: "Biologiya", time: "11:25 - 12:10" },
            { subject: "Rus tili", time: "12:15 - 13:00" }
        ],
        "Chorshanba": [
            { subject: "Ingliz tili", time: "08:00 - 08:45" },
            { subject: "Ona tili", time: "08:50 - 09:35" },
            { subject: "Kimyo", time: "09:40 - 10:25" },
            { subject: "Algebra", time: "10:35 - 11:20" },
            { subject: "Huquq", time: "11:25 - 12:10" },
            { subject: "Chizmachilik", time: "12:15 - 13:00" }
        ],
        "Payshanba": [
            { subject: "Geometriya", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Adabiyot", time: "09:40 - 10:25" },
            { subject: "Biologiya", time: "10:35 - 11:20" },
            { subject: "Texnologiya", time: "11:25 - 12:10" },
            { subject: "Musiqa", time: "12:15 - 13:00" }
        ],
        "Juma": [
            { subject: "Tarix", time: "08:00 - 08:45" },
            { subject: "Ingliz tili", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Ona tili", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Tarbiya", time: "12:15 - 13:00" }
        ],
        "Shanba": [
            { subject: "CHQBT", time: "08:00 - 08:45" },
            { subject: "Informatika", time: "08:50 - 09:35" },
            { subject: "Geografiya", time: "09:40 - 10:25" },
            { subject: "Kimyo", time: "10:35 - 11:20" }
        ]},   "11-B": {
        "Dushanba": [
            { subject: "Ona tili", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Informatika", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Ingliz tili", time: "12:15 - 13:00" }
        ],
        "Seshanba": [
            { subject: "Matematika", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Tarix", time: "09:40 - 10:25" },
            { subject: "Geografiya", time: "10:35 - 11:20" },
            { subject: "Biologiya", time: "11:25 - 12:10" },
            { subject: "Rus tili", time: "12:15 - 13:00" }
        ],
        "Chorshanba": [
            { subject: "Ingliz tili", time: "08:00 - 08:45" },
            { subject: "Ona tili", time: "08:50 - 09:35" },
            { subject: "Kimyo", time: "09:40 - 10:25" },
            { subject: "Algebra", time: "10:35 - 11:20" },
            { subject: "Huquq", time: "11:25 - 12:10" },
            { subject: "Chizmachilik", time: "12:15 - 13:00" }
        ],
        "Payshanba": [
            { subject: "Geometriya", time: "08:00 - 08:45" },
            { subject: "Fizika", time: "08:50 - 09:35" },
            { subject: "Adabiyot", time: "09:40 - 10:25" },
            { subject: "Biologiya", time: "10:35 - 11:20" },
            { subject: "Texnologiya", time: "11:25 - 12:10" },
            { subject: "Musiqa", time: "12:15 - 13:00" }
        ],
        "Juma": [
            { subject: "Tarix", time: "08:00 - 08:45" },
            { subject: "Ingliz tili", time: "08:50 - 09:35" },
            { subject: "Matematika", time: "09:40 - 10:25" },
            { subject: "Ona tili", time: "10:35 - 11:20" },
            { subject: "Jismoniy tarbiya", time: "11:25 - 12:10" },
            { subject: "Tarbiya", time: "12:15 - 13:00" }
        ],
        "Shanba": [
            { subject: "CHQBT", time: "08:00 - 08:45" },
            { subject: "Informatika", time: "08:50 - 09:35" },
            { subject: "Geografiya", time: "09:40 - 10:25" },
            { subject: "Kimyo", time: "10:35 - 11:20" }
        ]
    }
};
