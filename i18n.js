/* מעבר עברית / English – משותף לאתר ולכל הטפסים.
   איך זה עובד: מילון מחרוזות עבריות -> אנגלית. כשבוחרים English, כל טקסט שמופיע בדף (וגם טקסט שנוסף אחר כך)
   מוחלף לפי המילון. מה שאין לו תרגום במילון נשאר בעברית. את הבחירה זוכרים במכשיר. */
(function () {
  "use strict";
  var KEY = "rk_lang";
  var D = {
    /* ---------- מותג ---------- */
    "רכישות כדאיות": "Smart Group Buying",
    "כי באנו לעשות טוב ♥️": "Because we came to do good ♥️",
    "כי באנו לעשות טוב ❤️": "Because we came to do good ❤️",
    "כי באנו לעשות טוב": "Because we came to do good",
    "חיבור בין יצרנים ואנשים": "Connecting producers and people",
    "תוצרת ישירה מחקלאים ויצרנים מקומיים, במחירים כדאיים 💚": "Direct produce from local farmers and producers, at great prices 💚",
    /* ---------- טפסים: ראש הדף והפרטים ---------- */
    "דילוג לטופס": "Skip to form",
    "→ לכל הספקים": "→ All suppliers",
    "← לכל הספקים": "← All suppliers",
    "→ חזרה לכל הספקים": "→ Back to all suppliers",
    "טוען את הטופס…": "Loading the form…",
    "טוען את ההזמנה שלך…": "Loading your order…",
    "טופס הזמנה – ": "Order form – ",
    "טופס הזמנה": "Order form",
    "הפרטים שלך": "Your details",
    "מילאנו את הפרטים שלך מהפעם הקודמת (שמורים רק במכשיר הזה).": "We filled in your details from last time (saved only on this device).",
    "לא את/ה? ניקוי": "Not you? Clear",
    "שם מלא": "Full name",
    "טלפון": "Phone",
    "אימייל": "Email",
    "לכאן יישלח אישור ולינק לעריכה": "A confirmation and an edit link will be sent here",
    "עיר מגורים": "City",
    "נקודת איסוף": "Pickup point",
    "נקודת החלוקה": "Distribution point",
    "בחרו נקודת איסוף": "Choose a pickup point",
    "תאריך מועדף": "Preferred date",
    "הערות": "Notes",
    "מה מזמינים?": "What would you like to order?",
    "שם פרטי ושם משפחה, בעברית בלבד": "First and last name, in Hebrew only",
    "אפשר לכתוב רק אותיות בעברית": "Hebrew letters only",
    "אני מאשר/ת": "I agree",
    "מדיניות הפרטיות המלאה": "Full privacy policy",
    "💡 הפרטים נשמרים כבר בזמן המילוי, כדי שאוכל לחזור אליך אם ההזמנה לא תושלם. ורד": "💡 Your details are saved while you fill in the form, so I can get back to you if the order isn't completed. Vered",
    "שם וטלפון, ומה שנבחר בטופס, נשמרים כבר בזמן המילוי כדי שאפשר יהיה לחזור אליך אם ההזמנה לא תושלם; אחרי שליחת ההזמנה הטיוטה נמחקת, וטיוטות שלא הושלמו נמחקות אחרי שבועיים.": "Your name, phone and selections are saved while you fill in the form so we can get back to you if the order isn't completed. The draft is deleted once you submit, and unfinished drafts are deleted after two weeks.",
    "את/ה עורך/ת הזמנה קיימת": "You are editing an existing order",
    "📅 לצפייה בתאריכים הפנויים": "📅 View available dates",
    "📤 שליחת הטופס לחבר": "📤 Send this form to a friend",
    "מכירים עוד מישהו שיאהב את זה?": "Know someone who'd love this?",
    /* ---------- טפסים: כמויות והזמנה ---------- */
    "🔄 התחלה מחדש – איפוס כל הבחירות": "🔄 Start over – reset all choices",
    "לאפס את כל הבחירות?": "Reset all choices?",
    "הכמויות והבחירות במארזים יחזרו לאפס. הפרטים האישיים נשארים.": "Quantities and pack choices will be reset. Your personal details stay.",
    "כן, לאפס": "Yes, reset",
    "לא, להשאיר": "No, keep them",
    "בוחרים טעמים": "Choose flavors",
    "אפשר לבחור כמה מאותו טעם. מספר העוגיות צריך להיות שווה לגודל המארזים.": "You can choose several of the same flavor. The number of cookies must match the pack sizes.",
    "סה\"כ לתשלום": "Total to pay",
    "סה\"כ": "Total",
    "שליחת הזמנה": "Submit order",
    "שליחת הרשמה": "Submit registration",
    "שולח…": "Sending…",
    "אישור ההזמנה": "Order confirmation",
    "איפה תתקיים הסדנה?": "Where will the workshop take place?",
    "כמה משתתפים?": "How many participants?",
    "כמה מארזים?": "How many packs?",
    "מה תקבלו?": "What you'll get",
    "מארז": "Pack",
    "יחידה": "Unit",
    "מינימום הזמנה": "Minimum order",
    "מינימום": "Minimum",
    "יחידות": "units",
    "פרטים והוראות": "Details and instructions",
    "ההזמנה למוצר הזה נסגרה": "Ordering this product is closed",
    "₪ ליחידה": "₪ per unit",
    "(אפשר לשלב סוגים)": "(you can mix types)",
    "במקום": "instead of",
    "פחות": "Less",
    "כמות": "Quantity",
    "עוד": "More",
    "נשארו רק": "only",
    "✏️ הוספת הערה למוצר": "✏️ Add a note to this product",
    "אזל": "Sold out",
    "✓ נבחר": "✓ Selected",
    "– כלולה במבצע": "– included in the deal",
    "פיצות": "pizzas",
    "בחרו פיצה מיוחדת אחת": "Choose one special pizza",
    "פיצות מיוחדות (אפשר גם כמה מאותו סוג)": "special pizzas (several of the same kind is fine)",
    "חובה לבחור פיצה אחת": "You must choose one pizza",
    "חובה לבחור": "You must choose",
    "– חובה לבחור": "– required",
    "כבר בחרת": "You already chose",
    ". כדי להחליף, קודם מורידים אחת אחרת.": ". To switch, first remove another one.",
    "עוגיות": "cookies",
    "– עכשיו צריך לבחור": "– now you need to choose",
    "קודם בוחרים": "First choose",
    "✓ בחרת": "✓ You chose",
    "– המארזים מלאים!": "– the packs are full!",
    ", אבל יש מקום רק ל־": ", but there is room for only ",
    "– צריך להוריד": "– you need to remove",
    "נשארו": "left",
    "סגירה": "Close",
    "יש לבחור לפחות מארז אחד": "Please choose at least one pack",
    "יש לבחור לפחות פריט אחד": "Please choose at least one item",
    "מינימום הזמנה מ": "Minimum order from ",
    "₪ – כרגע בהזמנה": "₪ – currently in your order",
    "מזמינים לפחות": "Please order at least",
    "צריך לבחור": "You need to choose",
    "במבצעים שבחרת צריך לבחור": "In the deals you chose you need to pick",
    ", ובחרת": ", and you chose",
    "במארזים שבחרת יש": "The packs you chose hold",
    "טעמים. צריך שהמספרים יהיו שווים.": "flavors. The numbers must match.",
    /* ---------- טפסים: בדיקות ושגיאות ---------- */
    "יש לכתוב שם מלא (פרטי ומשפחה) בעברית": "Please write your full name (first and last) in Hebrew",
    "מספר טלפון לא תקין": "Invalid phone number",
    "כתובת מייל לא תקינה": "Invalid email address",
    "יש למלא עיר מגורים": "Please enter your city",
    "יש לבחור נקודת איסוף": "Please choose a pickup point",
    "יש לבחור איפה תתקיים הסדנה": "Please choose where the workshop will take place",
    "יש לסמן את תיבת האישור": "Please tick the confirmation box",
    "שגיאה בשליחה, נסו שוב": "Error sending, please try again",
    "שגיאה": "Error",
    "הטופס לא נמצא.": "Form not found.",
    "הטופס ייפתח בקרוב 🙂": "The form will open soon 🙂",
    "לא הצלחנו לטעון את הטופס. נסו לרענן את הדף בעוד רגע.": "We couldn't load the form. Please refresh the page in a moment.",
    "ההזמנות לשבוע זה נסגרו": "Orders for this week are closed",
    "– ההזמנה הבאה נפתחת ביום": "– the next order opens on",
    "ההזמנות נסגרו – אי אפשר לערוך עכשיו": "Orders are closed – editing is not possible now",
    "👀 הצצה בלבד: כך הטופס נראה כשהלקוח עצר. אי אפשר לשלוח מכאן, ושום דבר לא נשמר.": "👀 Preview only: this is how the form looked when the customer stopped. Nothing can be sent or saved from here.",
    "הצצה בלבד – אין שליחה": "Preview only – cannot submit",
    /* ---------- טפסים: אישור, עריכה, ביטול ---------- */
    "תודה! ההזמנה התקבלה": "Thank you! Your order was received",
    "תודה! ההרשמה התקבלה": "Thank you! Your registration was received",
    "תודה! ההזמנה עודכנה": "Thank you! Your order was updated",
    "לחצו כאן לתשלום בפייבוקס 👇": "Tap here to pay with PayBox 👇",
    "לתשלום בפייבוקס": "Pay with PayBox",
    "עריכת ההזמנה": "Edit order",
    "שלחנו אישור עם לינק לעריכה למייל שלך": "We emailed you a confirmation with an edit link",
    "🙂 המשכנו מאיפה שעצרת. אפשר לשנות ולשלוח.": "🙂 We picked up where you left off. You can change it and submit.",
    "כבר שלחת": "You already submitted",
    "– הנה היא. אפשר לעדכן ולשלוח שוב (היא תתעדכן, לא תיפתח חדשה).": "– here it is. You can update and resubmit (it will be updated, not duplicated).",
    "עדכון": "Update",
    "ביטול ההזמנה": "Cancel order",
    "ביטול הזמנה": "Cancel order",
    "לבטל את ההזמנה?": "Cancel the order?",
    "אי אפשר לשחזר אחרי הביטול.": "This can't be undone after cancelling.",
    "כן, לבטל": "Yes, cancel",
    "מבטל…": "Cancelling…",
    "ההזמנה בוטלה": "The order was cancelled",
    "שלחנו לך אישור ביטול למייל.": "We emailed you a cancellation confirmation.",
    "שילמת כבר בפייבוקס, או שיש שאלה לגבי הביטול?": "Already paid with PayBox, or have a question about the cancellation?",
    "לחצו כאן ותישלח לורד הודעה מוכנה בוואטסאפ – כדי שתחזיר לכם את הכסף או תחזור אליכם.": "Tap here to send Vered a ready-made WhatsApp message so she can refund you or get back to you.",
    "💬 הודעה לורד – החזר כספי בפייבוקס / שאלה על הביטול": "💬 Message Vered – PayBox refund / question about the cancellation",
    "שלום ורד, ביטלתי את ה": "Hi Vered, I cancelled my ",
    ". אני פונה לגבי החזר התשלום בפייבוקס (או שאלה לגבי הביטול) 🙏": ". I'm writing about the PayBox refund (or a question about the cancellation) 🙏",
    "(אולי השבוע כבר נסגר). אפשר למלא חדשה.": "(maybe this week has already closed). You can fill in a new one.",
    "לא מצאנו את ה": "We couldn't find your ",
    /* ---------- טפסים: נקודות איסוף ושליחים ---------- */
    "רמת השרון": "Ramat HaSharon",
    "חניון הנצח": "Netzach parking lot",
    "רעננה": "Ra'anana",
    "חניון מעון ויצו פרחים": "WIZO Prachim daycare parking lot",
    "גני תקוה": "Ganei Tikva",
    "גני תקווה": "Ganei Tikva",
    "חניון בית הספר אמירים, דרך המשי 9": "Amirim school parking lot, Derech HaMeshi 9",
    "שליחות": "Courier",
    "💰 עלות השליחות: 40 ₪ (משולם לשליח)": "💰 Courier fee: 40 ₪ (paid to the courier)",
    "שאוסף עבורכם מכל הספקים שהזמנתם עד פתח הבית .": "who collects your orders from all the suppliers and brings them to your door.",
    "כדי להזמין את השליח יש צורך לפנות אליו דרך אתר הבית": "To book the courier, contact him through the home site",
    "🕒 שעות החלוקה:": "🕒 Distribution hours:",
    "🧭 ניווט ב-Waze": "🧭 Navigate with Waze",
    "הגדלת התמונה:": "Enlarge image:",
    "– רכישות כדאיות": "– Smart Group Buying",
    "| רכישות כדאיות": "| Smart Group Buying",
    "לתמונה מוגדלת": "Enlarged image",
    "🍳 מתכונים עם המוצרים (": "🍳 Recipes with these products (",
    "💬 לקוחות ממליצים (": "💬 Customers recommend (",
    "תמונה מההמלצה": "Image from the recommendation",
    "מהמתכון": "from the recipe",
    "תמונות": "Photos",
    "מתוך": "of",
    /* ---------- טפסים: ספקים (כותרות ותיאורים) ---------- */
    "הזמנה": "Order",
    "להזמנה": "Order now",
    "הרשמה": "Register",
    "להרשמה": "Register now",
    "🔥 מבצעים": "🔥 Deals",
    "🥚 ביצי חופש טריות עם חלמון כתום – ישר מהמשק אלינו!": "🥚 Fresh free-range eggs with orange yolks – straight from the farm to us!",
    "🥟 סדנת גיוזה ודים סאם של אסיה הקטנה – חוויה אסייתית, טעימה ומלאת יצירה!": "🥟 Little Asia's gyoza and dim sum workshop – an Asian experience, tasty and full of creativity!",
    "🥑 משק כמרה מנווה ימין – אבוקדו האס ישר מהעץ, בלי הבחלה. 2 ק״ג ב־25 ₪. 🗓️ המשק מגיע פעם בשבועיים. ההזמנות נסגרות ביום שלישי ב־20:00.": "🥑 Kamara Farm from Neve Yamin – Hass avocado straight from the tree, unripened-picked free. 2 kg for 25 ₪. 🗓️ The farm comes every two weeks. Orders close Tuesday at 20:00.",
    "🥑 אבוקדו": "🥑 Avocado",
    "🍊 הדרים": "🍊 Citrus",
    "🥑 אבוקדו והדרים ישר מהעץ, ממשק ארליך בעמק חפר – בלי הבחלה! ⏰ הדרים: ההזמנה נסגרת ביום שלישי ב-9:00 בבוקר. אבוקדו: עד שלישי ב-20:00.": "🥑 Avocado and citrus straight from the tree, from Erlich Farm in Emek Hefer – no ripening treatment! ⏰ Citrus: orders close Tuesday at 9:00 AM. Avocado: until Tuesday 20:00.",
    "🍪 נור׳ז קוקיז לחנוכה – קינוח עבה עם מילויים, בין סופלה לעוגייה! מארזים של 4, 6 או 8 בטעמים לבחירה. ⏰ ההזמנות נסגרות ביום שלישי 1.12 ב-14:00, חלוקה ביום רביעי 2.12.": "🍪 Nur'z Cookies for Hanukkah – a thick filled dessert between a soufflé and a cookie! Packs of 4, 6 or 8 in flavors of your choice. ⏰ Orders close Tuesday 1.12 at 14:00, distribution Wednesday 2.12.",
    "🫓 ג'חנון": "🫓 Jachnun",
    "🍕 בצקים ורסק לפיצה": "🍕 Doughs and pizza sauce",
    "🥖 קובנות ולחמניות": "🥖 Kubaneh and rolls",
    "🌶️ סחוג וקינוחים": "🌶️ Zhug and desserts",
    "נטורינה": "Naturina",
    "מזוקקת": "Clarified",
    "נטורינה = תחליף חמאה צמחי (פרווה) על בסיס חלב קוקוס. לא שמן ולא מרגרינה.": "Naturina = a plant-based (pareve) butter substitute made from coconut milk. Not oil, not margarine.",
    "על מה הג׳חנון?": "What should the jachnun be made with?",
    "חמאה מזוקקת": "Clarified butter",
    "איזה קינוח?": "Which dessert?",
    "מלבי פרווה": "Pareve malabi",
    "מלבי שמנת": "Cream malabi",
    "קרם בוואריה": "Bavarian cream",
    "עוגת גבינה": "Cheesecake",
    "שימו לב: כל 5 הקינוחים במארז זהים – בוחרים סוג אחד בלבד. אי אפשר לשלב כמה סוגים.": "Note: all 5 desserts in the pack are identical – choose one type only. You can't mix types.",
    "קינוחים לבחירה": "desserts to choose",
    "🫓 הבצקים של חנוך – ג'חנון קפוא או אפוי, קובנות, כדורי בצק לפיצה ולחצ'פורי, לחמניות שום, סחוג וקינוחים. הכול בעבודת יד!": "🫓 Hanoch's Doughs – frozen or baked jachnun, kubaneh, pizza and khachapuri dough balls, garlic rolls, zhug and desserts. All handmade!",
    "🌯 בוריטו": "🌯 Burrito",
    "🍛 מנות בול": "🍛 Ready meals",
    "💪 50 גרם חלבון של סלאי – בוריטו ומנות בול מוכנות, לפחות 50 גרם חלבון בכל מנה, מירקות ומוצרים אורגניים. יש גם טורטיית כוסמת ללא גלוטן!": "💪 Salai's 50 Grams of Protein – ready burritos and meals, at least 50 grams of protein per serving, made from organic vegetables and products. Gluten-free spelt tortilla available too!",
    "🌴 תמרים ומוצרי תמר": "🌴 Dates and date products",
    "🌱 אספרגוס טרי": "🌱 Fresh asparagus",
    "🌴 משק רוזנברג מעין תמר – תמרי מג'הול ברמת ייצוא, סילאן טבעי, בזיליקום טרי, תבלינים, פסטו ותה מעשבי המשק.": "🌴 Rosenberg Farm from Ein Tamar – export-grade Medjool dates, natural silan, fresh basil, spices, pesto and herbal tea from the farm.",
    "🥐 מונקה – עוגות בריוש כרוך גדולות במילויים עשירים, עוגות מיוחדות, עוגיות וקינוחים טבעוניים וללא גלוטן.": "🥐 Monka – large rolled brioche cakes with rich fillings, special cakes, cookies, and vegan and gluten-free desserts.",
    "חומוס הגיבור": "Hummus HaGibor",
    "🧆 חומוס הגיבור מפרדס חנה – חומוסים עם תוספות, טחינה מוכנה וגולמית, פיתות, סלטים, מארזים משפחתיים ומלבי.": "🧆 Hummus HaGibor from Pardes Hanna – hummus with toppings, ready and raw tahini, pitas, salads, family packs and malabi.",
    "🍕 פיצות נפוליטניות": "🍕 Neapolitan pizzas",
    "📦 ערכות ובצק להכנה בבית": "📦 Home kits and dough",
    "🧀 רטבים, גבינות וקמח": "🧀 Sauces, cheeses and flour",
    "🍕 אלי נאפולי – פיצה נפוליטנית אמיתית מהטאבון: פיצות מוכנות, ערכות להכנה בבית וכדורי בצק בהתפחה של 48 שעות!": "🍕 Eli Napoli – real Neapolitan pizza from the oven: ready pizzas, home kits and 48-hour-proofed dough balls!",
    "🫒 שמן זית ארבקינה – מהמסיק הראשון": "🫒 Arbequina olive oil – first harvest",
    "🌿 שמן זית קורנייקי – מהמסיק הראשון": "🌿 Koroneiki olive oil – first harvest",
    "🏺 כלים לשמן זית": "🏺 Olive oil containers",
    "🧼 סבוני שמן זית": "🧼 Olive oil soaps",
    "🫒 שמן ברמה מקיבוץ גשור – שמן זית כתית מעולה בכבישה קרה, חומציות עד 0.3%. ארבקינה וקורנייקי, כלי אחסון וסבוני שמן זית בעבודת יד. ⏰ ההזמנות נסגרות ביום החלוקה ב-10:00.": "🫒 Barama Oil from Kibbutz Gshur – extra virgin cold-pressed olive oil, acidity up to 0.3%. Arbequina and Koroneiki, storage containers and handmade olive oil soaps. ⏰ Orders close on distribution day at 10:00.",
    "💝 ערכות מתנה": "💝 Gift sets",
    "🌸 שמנים וחליטות": "🌸 Oils and infusions",
    "🪵 טיהור וזימון": "🪵 Cleansing and calling",
    "💎 קריסטלים": "💎 Crystals",
    "איזו אבן קריסטל?": "Which crystal stone?",
    "איזו אבן?": "Which stone?",
    "אמטיסט": "Amethyst",
    "רוז קוורץ": "Rose quartz",
    "קוורץ": "Quartz",
    "אוונטורין ירוק": "Green aventurine",
    "לארוז למתנה?": "Gift wrap?",
    "בלי אריזת מתנה": "No gift wrap",
    "לארוז למתנה": "Gift wrap it",
    "🌸 רכישה מרוכזת חד-פעמית של הלוטוס הכחול – שמנים, חליטות, קריסטלים וערכות מתנה. אין בעיה של כשרות. ⏰ ההזמנות נסגרות ב-26.12 בחצות, חלוקה ב-30.12.": "🌸 One-time group purchase from The Blue Lotus – oils, infusions, crystals and gift sets. No kashrut issue. ⏰ Orders close 26.12 at midnight, distribution 30.12.",
    "בשעה": "at",
    /* ---------- אתר: ניווט וכותרות ---------- */
    "דילוג לתוכן הראשי": "Skip to main content",
    "חיפוש בכל האתר": "Search the whole site",
    "💚 קצת עלינו": "💚 About us",
    "🛒 ספקי השבוע": "🛒 This week's suppliers",
    "🛵 שליחים": "🛵 Couriers",
    "📝 רשימת הקניות": "📝 Shopping list",
    "📣 הודעות": "📣 Announcements",
    "🍳 מתכונים": "🍳 Recipes",
    "💬 לקוחות ממליצים": "💬 Customers recommend",
    "📸 גלריה": "📸 Gallery",
    "💬 התקשרות עם ורד": "💬 Contact Vered",
    "📲 לחצו כאן לשמירת האפליקציה במסך הבית": "📲 Tap here to save the app to your home screen",
    "ספקי השבוע": "This week's suppliers",
    "הספקים שלנו": "Our suppliers",
    "הכל": "All",
    "פירות, ירקות ומשקים": "Fruit, vegetables and farms",
    "ביצים, גבינות ומעדנייה": "Eggs, cheese and deli",
    "בשר ודגים": "Meat and fish",
    "מאפים ובצקים": "Baked goods and dough",
    "אוכל מוכן": "Ready food",
    "מתוקים": "Sweets",
    "מזווה": "Pantry",
    "טבע, בריאות וטיפוח": "Nature, health and care",
    "רק פתוחים להזמנות": "Open for orders only",
    "לפי מועד סגירה": "By closing time",
    "לפי א–ב": "Alphabetical",
    "סינון לפי סוג": "Filter by type",
    "חיפוש ספק או מוצר (גבינות, פטריות, דגים…)": "Search a supplier or product (cheese, mushrooms, fish…)",
    "כותבים שם ספק או מוצר…": "Type a supplier or product name…",
    "לא נמצאו ספקים שמתאימים לחיפוש.": "No suppliers match your search.",
    "יום שישי: משלוח עד הבית 🚚": "Friday: home delivery 🚚",
    "סדנאות 🥟": "Workshops 🥟",
    "הזמנה ותשלום": "Ordering and payment",
    "ההזמנה והתשלום מתבצעים אצל כל ספק בנפרד, בחנות שלו או בטופס ההזמנה. שליחת הזמנה מחייבת בתשלום.": "Ordering and payment are done with each supplier separately, in their store or order form. Submitting an order obligates payment.",
    "איסוף בזמן": "Pick up on time",
    "מגיעים לנקודת החלוקה בשעה שפורסמה ובודקים את ההזמנה במקום.": "Arrive at the distribution point at the published time and check your order on the spot.",
    "שאלות? ורד כאן": "Questions? Vered is here",
    "וואטסאפ:": "WhatsApp:",
    "שליחת הודעה בוואטסאפ": "Send a WhatsApp message",
    "חוסר או בעיה בהזמנה? לטופס ההתקשרות": "Missing item or a problem with your order? Go to the contact form",
    "יום רביעי": "Wednesday",
    "החלוקה הקרובה": "Next distribution",
    "נקודות החלוקה": "Distribution points",
    "📍 נקודות איסוף": "📍 Pickup points",
    "נקודות חלוקה ביום רביעי": "Wednesday distribution points",
    /* ---------- אתר: כרטיס ספק ---------- */
    "פתוח להזמנות עד": "Open for orders until",
    "פתוח להזמנות": "Open for orders",
    "ההזמנות נסגרו לשבוע הזה": "Orders for this week are closed",
    "🔒 היצרן סגור להזמנות": "🔒 The producer is closed for orders",
    "אפשר להיכנס, להסתכל ולהתרשם – אבל כרגע אי אפשר להזמין": "You can come in and browse, but ordering is not possible right now",
    "מגיע השבוע": "Arriving this week",
    "לא מגיע השבוע": "Not arriving this week",
    "מגיע בשבוע הבא": "Arriving next week",
    "השבוע!": "This week!",
    "כל שבוע": "every week",
    "כל שבועיים": "every two weeks",
    "ההגעה הבאה:": "Next arrival:",
    "התאריך הבא:": "Next date:",
    "זמן הגעה:": "Arrival:",
    "יעודכן בקרוב": "to be updated soon",
    "הגעה לא קבועה – כל פעם קובעים את התאריך הבא": "Irregular arrival – the next date is set each time",
    "להזמנה בטופס": "Order via form",
    "להזמנה בחנות": "Order in the store",
    "להרשמה לסדנה": "Register for the workshop",
    "קרא עוד": "Read more",
    "כשר": "Kosher",
    "לא כשר": "Not kosher",
    "כשרות": "Kashrut",
    "הקפדה על כשרות, ללא תעודה": "Kashrut observed, no certificate",
    "יום שישי, משלוח עד הבית": "Friday, home delivery",
    "🚚 יום שישי, משלוח עד הבית": "🚚 Friday, home delivery",
    "הסרה מרשימת הקניות": "Remove from shopping list",
    "✓ ברשימת הקניות": "✓ On the shopping list",
    "תשלום ב": "Payment via ",
    "🛒 השבוע בחנות:": "🛒 In the store this week:",
    "ימים": "days",
    "שעות": "hours",
    "דקות": "minutes",
    "ראשון": "Sunday", "שני": "Monday", "שלישי": "Tuesday", "רביעי": "Wednesday", "חמישי": "Thursday", "שישי": "Friday", "שבת": "Saturday",
    /* ---------- אתר: רשימת קניות ושליחים ---------- */
    "🛒 רשימת הקניות שלי": "🛒 My shopping list",
    "רשימת הקניות שלי": "My shopping list",
    "🛒 ברשימת הקניות שלי": "🛒 On my shopping list",
    "🛒 הספקים ברשימה שלי": "🛒 Suppliers on my list",
    "בחרו לכם מי עולה לעגלת הקניות 🛒": "Choose who goes into your shopping cart 🛒",
    "הרשימה מתאפסת לבד אחרי כל חלוקה.": "The list resets automatically after each distribution.",
    "הרשימה ריקה": "The list is empty",
    "הרשימה עוד ריקה": "The list is still empty",
    "העתקת הרשימה": "Copy the list",
    "העתקת הקישור": "Copy the link",
    "תשלום לספקים ברשימה": "Pay the suppliers on the list",
    "שיתוף הרשימה למי שאוסף": "Share the list with whoever is collecting",
    "🔄 איפוס הרשימה": "🔄 Reset the list",
    "הרשימה אופסה.": "The list was reset.",
    "📍 איסוף עצמי, או מישהו שאוסף בשבילי": "📍 Self pickup, or someone collecting for me",
    "לא צריך שליח, אוספים בעצמנו": "No courier needed, we'll collect it ourselves",
    "שליחים עד הבית 🛵": "Home couriers 🛵",
    "🛵 משלוח עד הבית עם שליח": "🛵 Home delivery with a courier",
    "השליח אוסף עבורכם את ההזמנות מכל היצרנים, ומביא אותן עד פתח הבית.": "The courier collects your orders from all the producers and brings them to your door.",
    "40 ₪ למשלוח, משלמים לשליח.": "40 ₪ per delivery, paid to the courier.",
    "שליחת רשימת הקניות לשליח ←": "Send the shopping list to the courier ←",
    "שליחת הרשימה בוואטסאפ ←": "Send the list on WhatsApp ←",
    "שליחה לשליח בוואטסאפ": "Send to the courier on WhatsApp",
    "שם מלא בעברית *": "Full name in Hebrew *",
    "נקודת האיסוף שלכם *": "Your pickup point *",
    "רחוב ומספר בית *": "Street and house number *",
    "עיר *": "City *",
    "הערות לשליח": "Notes for the courier",
    "מייל *": "Email *",
    "טלפון *": "Phone *",
    "נקודת החלוקה *": "Distribution point *",
    "שליחה": "Send",
    "ביטול": "Cancel",
    "מחובר ✓": "Connected ✓",
    "מתחבר…": "Connecting…",
    /* ---------- אתר: קצת עלינו ---------- */
    "💚 קצת עלינו ": "💚 About us ",
    "נעים להכיר, אני ורד ואני פה בשבילכם": "Nice to meet you, I'm Vered and I'm here for you",
    "דברים טובים, קורים במקרה…": "Good things happen by chance…",
    "המטרות שלנו:": "Our goals:",
    "♡ להכיר ולתמוך במשקים, חקלאים ועסקים בישראל": "♡ Get to know and support farms, farmers and businesses in Israel",
    "♡ ליהנות מכוח הקהילה: אתם מחליטים מה טוב לכם, ונשארים רק הספקים האיכותיים שאתם מרוצים מהם": "♡ Enjoy the power of the community: you decide what's good for you, and only the quality suppliers you're happy with stay",
    "♡ מוצר טוב ואיכותי במחיר כדאי,": "♡ A good, quality product at a worthwhile price,",
    "♡ סובלנות, אדיבות ועזרה הדדית, ושאיפה להוגנות בחברה הישראלית": "♡ Tolerance, courtesy and mutual help, and a drive for fairness in Israeli society",
    "לשתף חבר בוואטסאפ": "Share with a friend on WhatsApp",
    "לשתף חבר בוואטסאפ ולהפיץ את הטוב": "Share with a friend on WhatsApp and spread the good",
    "💚 שיתוף האתר בוואטסאפ": "💚 Share the site on WhatsApp",
    "איך זה עובד": "How it works",
    "היצרנים מגיעים עד אליכם": "The producers come to you",
    "שוק נייד שמפיץ את הטוב": "A mobile market spreading the good",
    "תומכים ביצרנים מקומיים": "Supporting local producers",
    "מחזקים חקלאים, יצרנים ועסקים קטנים מהסביבה": "Strengthening nearby farmers, producers and small businesses",
    "חוסכים כסף": "Save money",
    "הכוח של הקהילה מוריד מחירים, ותמורה טובה לכל שקל": "The community's power lowers prices, with good value for every shekel",
    "מעשירים את השולחן": "Enrich your table",
    "תוצרת טרייה, מגוונת ומיוחדת במינה": "Fresh, varied and special produce",
    "קהילה אחת אלופה": "One champion community",
    "תוצרת מקומית": "Local produce",
    "רכישות איכותיות וכדאיות ברמת השרון, הרצליה, רעננה, גני תקוה והסביבה, במטרה להפיץ את הטוב ❤️": "Quality, worthwhile purchases in Ramat HaSharon, Herzliya, Ra'anana, Ganei Tikva and the area, to spread the good ❤️",
    "מטרות הקבוצה": "The group's goals",
    "ברוכים הבאים ל\"רכישות כדאיות\" ❤": "Welcome to \"Smart Group Buying\" ❤",
    "💞 ורד": "💞 Vered",
    "ורד קיסר, רכישות כדאיות": "Vered Ceysar, Smart Group Buying",
    "ורד": "Vered",
    /* ---------- אתר: חלקי תוכן ---------- */
    "הודעות ועדכונים": "Announcements and updates",
    "לקוחות ממליצים": "Customers recommend",
    "מתכונים והוראות הכנה": "Recipes and preparation instructions",
    "מארזים ומתנות": "Packs and gifts",
    "הטבות לחברי הקהילה": "Community member benefits",
    "גם אתם ממליצים? ❤️": "Recommending too? ❤️",
    "ההמלצה שלכם עוזרת לקונים אחרים לבחור, ולחקלאים וליצרנים שלנו להמשיך ולגדול 💛": "Your recommendation helps other buyers choose, and helps our farmers and producers keep growing 💛",
    "ספרו לנו מה אהבתם. ורד עוברת על כל המלצה ומפרסמת אותה כאן.": "Tell us what you loved. Vered reviews every recommendation and publishes it here.",
    "💬 שליחת המלצה": "💬 Send a recommendation",
    "מה חברי הקהילה מספרים": "What community members say",
    "האנשים שלנו": "Our people",
    "המוצרים שלנו": "Our products",
    "יש לכם מתכון? 🍳": "Got a recipe? 🍳",
    "🍳 שליחת מתכון": "🍳 Send a recipe",
    "📸 שליחת תמונה לגלריה": "📸 Send a photo to the gallery",
    "גלריית התמונות שלנו 📸": "Our photo gallery 📸",
    "גלריית האנשים שלנו": "Our people gallery",
    "גלריית המוצרים שלנו": "Our products gallery",
    "שיתופי פעולה": "Collaborations",
    "רוצים להציע הטבה לחברי הקהילה? 🎁": "Want to offer a benefit to community members? 🎁",
    "🎁 הצעת הטבה": "🎁 Offer a benefit",
    "📬 הצטרפות לעדכונים": "📬 Join updates",
    "הצטרפות למאגר הלקוחות": "Join the customer list",
    "להצטרפות": "Join",
    "שירות, טעויות ופירגונים": "Service, mistakes and compliments",
    "שלום לכולם,": "Hello everyone,",
    "חוסרים או בעיות": "Missing items or problems",
    "ממלאים את הטופס ביום החלוקה או עד יום למחרת": "Fill in the form on distribution day or by the next day",
    "זמן טיפול": "Handling time",
    "עד 4 ימי עסקים": "Up to 4 business days",
    "פירגונים ❤️": "Compliments ❤️",
    "מתי שבא לכם, וכמה שיותר": "Whenever you like, as many as you like",
    "לטופס ההתקשרות ←": "To the contact form ←",
    "שאלה קצרה? וואטסאפ לורד": "A quick question? WhatsApp Vered",
    "קבוצת הפייסבוק": "Facebook group",
    "וואטסאפ לורד": "WhatsApp Vered",
    "הצהרת נגישות": "Accessibility statement",
    "הגדרות פרטיות ועוגיות": "Privacy and cookie settings",
    "מדיניות פרטיות ושימוש במידע": "Privacy policy and data use",
    "מדיניות הפרטיות": "Privacy policy",
    "פרטיות ועוגיות": "Privacy and cookies",
    "רק הכרחי": "Necessary only",
    "חשוב לדעת": "Important to know",
    "הודעה חשובה ❤️": "Important notice ❤️",
    "הבאה": "Next",
    "הקודמת": "Previous",
    "תמונה מוגדלת": "Enlarged image",
    "פריט חדש": "New item"
  };
  /* מפתחות קצרים (עד 6 אותיות) מוחלפים רק כמילה שלמה, כדי לא לשבור מילים אחרות */
  var keys = Object.keys(D).sort(function (a, b) { return b.length - a.length; });
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  var HB = "\\u0590-\\u05FF";
  var re;
  try {
    re = new RegExp(keys.map(function (k) {
      var e = esc(k);
      return k.length <= 6 ? "(?<![" + HB + "])" + e + "(?![" + HB + "])" : e;
    }).join("|"), "g");
  } catch (err) {   /* דפדפן ישן בלי lookbehind: בלי הגנת מילה שלמה למפתחות קצרים, ובלי המפתחות הקצרים מאוד */
    re = new RegExp(keys.filter(function (k) { return k.length > 6; }).map(esc).join("|"), "g");
  }
  function tr(s) { return s.replace(re, function (m) { return D[m] != null ? D[m] : m; }); }
  var HEB = /[\u0590-\u05FF]/;
  var orig = new Map();           /* צומת/אלמנט -> המקור בעברית, כדי שאפשר יהיה לחזור */
  var ATTRS = ["placeholder", "aria-label", "title", "alt"];
  var lang = "he", obs = null;
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, SELECT: 0, NOSCRIPT: 1 };

  function doText(n) {
    var v = n.nodeValue;
    if (!v || !HEB.test(v)) return;
    var t = tr(v);
    if (t !== v) { if (!orig.has(n)) orig.set(n, v); n.nodeValue = t; }
  }
  function doEl(e) {
    if (e.nodeType !== 1 || e.tagName === "SCRIPT" || e.tagName === "STYLE" || e.closest("[data-notr]")) return;
    ATTRS.forEach(function (a) {
      var v = e.getAttribute && e.getAttribute(a);
      if (v && HEB.test(v)) {
        var t = tr(v);
        if (t !== v) { var o = orig.get(e) || {}; if (!(a in o)) o[a] = v; orig.set(e, o); e.setAttribute(a, t); }
      }
    });
    if (e.tagName === "OPTION" && e.firstChild && e.firstChild.nodeType === 3) doText(e.firstChild);
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { if (!(root.parentNode && (SKIP[root.parentNode.tagName] || (root.parentNode.closest && root.parentNode.closest("[data-notr]"))))) doText(root); return; }
    if (root.nodeType !== 1) return;
    doEl(root);
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, null), n;
    while ((n = tw.nextNode())) {
      if (n.nodeType === 3) { var p = n.parentNode; if (p && !SKIP[p.tagName] && !(p.closest && p.closest("[data-notr]"))) doText(n); }
      else doEl(n);
    }
  }
  function start() {
    obs = new MutationObserver(function (ms) {
      obs.disconnect();
      ms.forEach(function (m) {
        if (m.type === "childList") m.addedNodes.forEach(walk);
        else if (m.type === "characterData") walk(m.target);
        else if (m.type === "attributes") doEl(m.target);
      });
      attach();
    });
    attach();
  }
  function attach() { obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS }); }
  function setLang(l, save) {
    lang = l;
    if (save) { try { sessionStorage.setItem(KEY, l); } catch (e) {} }
    var h = document.documentElement;
    if (l === "en") {
      h.lang = "en"; h.dir = "ltr"; h.classList.add("lang-en");
      if (!obs) start();
      obs.disconnect();
      walk(document.body); attach();
      if (!document.title.match(/[A-Za-z]{4}/)) { if (!orig.has("title")) orig.set("title", document.title); document.title = tr(document.title); }
    } else {
      if (obs) obs.disconnect();
      orig.forEach(function (v, k) {
        if (k === "title") { document.title = v; return; }
        if (k.nodeType === 3) { if (k.isConnected) k.nodeValue = v; }
        else if (k.nodeType === 1) { for (var a in v) k.setAttribute(a, v[a]); }
      });
      orig.clear();
      h.lang = "he"; h.dir = "rtl"; h.classList.remove("lang-en");
    }
    paint();
  }
  function button() {
    if (document.getElementById("rk-lang")) return;
    var w = document.createElement("div");
    w.id = "rk-lang"; w.setAttribute("data-notr", "1"); w.setAttribute("role", "group"); w.setAttribute("aria-label", "שפה / Language");
    w.style.cssText = "display:inline-flex;direction:ltr;border:1px solid #9FB3B0;border-radius:999px;overflow:hidden;background:#fff;font:600 12.5px/1.2 system-ui,Arial,sans-serif;vertical-align:middle";
    [["he", "עברית"], ["en", "English"]].forEach(function (x) {
      var b = document.createElement("button");
      b.type = "button"; b.setAttribute("data-l", x[0]); b.textContent = x[1];
      b.style.cssText = "border:0;padding:4px 10px;min-height:28px;cursor:pointer;font:inherit;background:#fff;color:#4F6B6C";
      b.onclick = function () { setLang(x[0], true); };
      w.appendChild(b);
    });
    /* שורה קטנה מעל תוכן הדף (לא צפה, לא מכסה את הכותרת) */
    var row = document.createElement("div");
    row.setAttribute("data-notr", "1");
    row.style.cssText = "display:flex;justify-content:flex-start;direction:ltr;max-width:640px;margin:6px auto 0;padding:0 14px";
    row.appendChild(w);
    var main = document.getElementById("main");
    if (main && main.parentNode) main.parentNode.insertBefore(row, main); else document.body.insertBefore(row, document.body.firstChild);
    paint();
  }
  function paint() {
    var w = document.getElementById("rk-lang"); if (!w) return;
    Array.prototype.forEach.call(w.querySelectorAll("button"), function (b) {
      var on = b.getAttribute("data-l") === lang;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.style.background = on ? "#4F6B6C" : "#fff"; b.style.color = on ? "#fff" : "#4F6B6C";
    });
  }
  function init() {
    button();
    var q = /[?&]lang=(en|he)/.exec(location.search), saved = null;
    try { saved = sessionStorage.getItem(KEY); } catch (e) {}
    var want = q ? q[1] : saved;
    if (want === "en") setLang("en", false);
  }
  window.RKLang = { set: function (l) { setLang(l, true); }, get: function () { return lang; }, dict: D };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
