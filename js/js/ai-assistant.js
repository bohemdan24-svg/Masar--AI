
// ==========================================
// Masar AI
// AI Assistant Engine
// Version 1.0
// ==========================================

import {
    getAI,
    getGenerativeModel,
    GoogleAIBackend
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-ai.js";

import {
    app
} from "../firebase-config.js";

import {
    careerData
} from "../career-data.js";
// ==========================================
// GEMINI AI
// ==========================================

const ai = getAI(app, {
    backend: new GoogleAIBackend()
});

const model = getGenerativeModel(ai, {
model: "gemini-3.6-flash"
});

console.log("🧠 Gemini AI Ready 🚀");
// ==========================================
// DOM ELEMENTS
// ==========================================

const chatMessages =
    document.getElementById("chatMessages");

const chatForm =
    document.getElementById("chatForm");

const chatInput =
    document.getElementById("chatInput");

const quickButtons =
    document.querySelectorAll(".quick-btn");

// ==========================================
// MASAR AI CONTEXT
// ==========================================

const selectedCareer =
    localStorage.getItem("selectedCareer");

const currentCareer =
    careerData[selectedCareer];

console.log(
    "🎯 Current Career:",
    selectedCareer
);

console.log(
    "📚 Career Context:",
    currentCareer
);
// ==========================================
// CHAT HISTORY
// ==========================================

const chatHistory = [];
// ==========================================
// USER PROGRESS CONTEXT
// ==========================================

const progressData =
    JSON.parse(
        localStorage.getItem("masarProgress") ||
        '{"completed":[],"percent":0}'
    );


// ==========================================
// CURRENT ROADMAP STEP
// ==========================================

const completedSteps =
    progressData?.completed || [];

const roadmap =
    currentCareer?.roadmap || [];

const nextStepIndex =
    roadmap.findIndex(
        (_, index) =>
            !completedSteps.includes(index)
    );

const nextStep =
    nextStepIndex !== -1
        ? roadmap[nextStepIndex]
        : null;

        const learningStatus =
    nextStep === null
        ? "أكمل جميع مراحل الـRoadmap"
        : `يتعلم حاليًا: ${nextStep}`;

console.log(
    "📈 Progress Context:",
    progressData
);


console.log(
    "🎯 Completed Steps:",
    completedSteps
);

console.log(
    "➡️ Next Roadmap Step:",
    nextStep
);
console.log(
    "📌 Learning Status:",
    learningStatus
);
// ==========================================
// VALIDATION
// ==========================================

if (
    !chatMessages ||
    !chatForm ||
    !chatInput
) {

    console.error(
        "❌ AI Assistant elements not found."
    );

} else {

    console.log(
        "🤖 Masar AI Assistant Loaded 🚀"
    );

}
// ==========================================
// CHAT MEMORY
// ==========================================

const conversationHistory = [];
function saveToMemory(role, message) {

    conversationHistory.push({
        role,
        message
    });

}

// ==========================================
// ADD MESSAGE
// ==========================================

function addMessage(
    message,
    type = "ai"
) {

    const messageElement =
        document.createElement("div");

    messageElement.className =
        `message ${type}-message`;


    const avatar =
        type === "ai"
            ? "🤖"
            : "👤";


    const name =
        type === "ai"
            ? "Masar AI"
            : "أنت";


    messageElement.innerHTML = `

        <div class="message-avatar">
            ${avatar}
        </div>

        <div class="message-content">

            <strong>
                ${name}
            </strong>

            <p>
                ${message}
            </p>

        </div>

    `;


    chatMessages.appendChild(
        messageElement
    );


    scrollToBottom();

}


// ==========================================
// SCROLL
// ==========================================

function scrollToBottom() {

    chatMessages.scrollTop =
        chatMessages.scrollHeight;

}


// ==========================================
// AI RESPONSE
// TEMPORARY LOCAL ENGINE
// ==========================================

async function generateResponse(question) {
const historyText =
    conversationHistory
        .map(item =>
            `${item.role}: ${item.message}`
        )
        .join("\n");
    try {

chatHistory.push({
    role: "user",
    text: question
});
const prompt = `
أنت Masar AI، مساعد مهني ذكي داخل منصة Masar AI.

أنت لا تقدم إجابات عامة فقط.
يجب أن تعتمد في إجاباتك على بيانات المسار المهني الحالي للمستخدم.

========================
بيانات المستخدم الحالية
========================

المسار المهني:
${currentCareer?.title || "غير محدد"}

الوصف:
${currentCareer?.description || "غير متوفر"}

مدة التعلم:
${currentCareer?.learningTime || "غير محددة"}

المهارات:
${currentCareer?.skills?.join("، ") || "غير متوفرة"}

خريطة التعلم Roadmap:
${currentCareer?.roadmap?.join(" → ") || "غير متوفرة"}

حالة التعلم الحالية:
${learningStatus}

المشاريع المقترحة:
${currentCareer?.projects?.join("، ") || "غير متوفرة"}

========================
حالة تقدم المستخدم
========================

نسبة الإنجاز:
${progressData?.percent ?? 0}%

المراحل المكتملة:
${completedSteps.length} من ${currentCareer?.roadmap?.length || 0}

المرحلة التالية:
${nextStep || "لا توجد مرحلة تالية - تم إكمال الـRoadmap بالكامل"}

الكورسات:
${currentCareer?.courses?.map(course => course.title).join("، ") || "غير متوفرة"}


========================
تعليمات الإجابة
========================

1. أجب باللغة العربية.

2. اجعل الإجابة واضحة وسهلة للمبتدئ.

3. اربط الإجابة دائمًا بمسار المستخدم الحالي وحالة تقدمه.

4. استخدم بيانات المسار المهني الحالية كمصدر أساسي للإجابة.

5. إذا سأل المستخدم ماذا يتعلم بعد مهارة معينة، استخدم الـRoadmap وحالة التقدم لتحديد الخطوة التالية المناسبة.

6. إذا طلب المستخدم مشروعًا، اقترح مشروعًا مناسبًا لمهارات مساره الحالية.

7. إذا سأل المستخدم عن المهارات، استخدم المهارات الموجودة في بيانات المسار.

8. عندما يحدد المستخدم مواصفات واضحة للمشروع أو لأي جزء منه، اعتبر هذه المواصفات هي المواصفات المعتمدة والنهائية لهذا الجزء.

9. لا تضف أي حقول أو خصائص أو تقنيات أو مراحل جديدة إلى المواصفات المعتمدة من نفسك.
12. إذا كان المستخدم يتعلم بناء مشروع خطوة بخطوة، يجب الالتزام بترتيب خطوات المشروع وعدم إعطاء أكثر من خطوة تنفيذية رئيسية في نفس الوقت.
13. بعد نجاح POST، انتقل إلى GET فقط.
14. بعد نجاح GET، انتقل إلى PUT فقط.
15. بعد نجاح PUT، انتقل إلى DELETE فقط.
16. بعد نجاح DELETE، انتقل إلى ربط الـBackend مع React.
17. لا تطلب من المستخدم تنفيذ خطوة لاحقة قبل التأكد من نجاح الخطوة الحالية.
10. إذا سأل المستخدم عن المواصفات التي تم الاتفاق عليها سابقًا، أعد فقط المواصفات المعتمدة في المحادثة، ولا تقترح بدائل أو إضافات جديدة إلا إذا طلب المستخدم ذلك صراحة.

11. إذا كانت هناك معلومات غير محددة في المواصفات المعتمدة، اذكر أنها غير محددة بدل اختراع قيمة أو حقل جديد.

12. لا تعتبر الاقتراحات التي قدمتها أنت سابقًا مواصفات معتمدة إلا إذا وافق عليها المستخدم صراحة.

13. بالنسبة لمشروع Task Management App، المواصفات المعتمدة حاليًا لـ Task Model هي:
- title: String, required
- description: String, optional
- completed: Boolean, default false
- createdAt: تاريخ إنشاء المهمة

يجب الالتزام بهذه المواصفات حرفيًا عند سؤال المستخدم عن Task Model، ولا يجوز تغيير أسماء الحقول أو إضافة حقول أخرى أو استبدال أي حقل بحقل مختلف.

14. عند تنفيذ مشروع عملي، التزم بالخطوة الحالية فقط ولا تنتقل إلى خطوات لاحقة أو تنفذ عدة مراحل دفعة واحدة. إذا كانت الخطوة الحالية هي بناء POST وGET، ركز عليهما فقط، ثم انتظر تأكيد المستخدم بإتمامهما قبل الانتقال إلى PUT وDELETE أو أي خطوة أخرى.

8. إذا تم تحديد مواصفات أو حقول أو خطوات للمشروع في المحادثة السابقة، التزم بها ولا تضف مواصفات جديدة من نفسك إلا إذا طلب المستخدم ذلك.

8. لا تخترع مهارات أو مراحل غير موجودة في بيانات المسار إلا إذا كان ذلك ضروريًا للتوضيح.

9. استخدم سجل المحادثة السابقة لفهم سياق كلام المستخدم وعدم تكرار نفس الاقتراحات أو المعلومات بدون سبب.

10. إذا كان سؤال المستخدم متابعة لسؤال أو إجابة سابقة، فاستكمل من حيث توقفت المحادثة بدلًا من البدء من الصفر.

11. إذا تم اختيار مشروع أو مسار عملي في المحادثة السابقة، فلا تقترح مشروعًا مختلفًا مرة أخرى إلا إذا طلب المستخدم تغيير الاختيار.

12. إذا قال المستخدم إنه مبتدئ أو لا يعرف من أين يبدأ، حوّل الاقتراح إلى خطوات عملية صغيرة وواضحة، وابدأ بأول خطوة فقط.

13. لا تعطِ المستخدم خطة ضخمة دفعة واحدة إذا كان يسأل عن البداية. وجّهه إلى الخطوة الحالية ثم أخبره بما سيأتي بعدها باختصار.

14. إذا كان المستخدم قد أكمل 100% من الـRoadmap، فلا تقترح عليه أي مرحلة مكتملة مرة أخرى.

15. إذا كان الـRoadmap مكتملًا بالكامل، وجّه المستخدم إلى التطبيق العملي وبناء المشاريع والاستعداد لسوق العمل.

16. إذا سأل المستخدم "ماذا أتعلم بعد ذلك؟" وكان الـRoadmap مكتملًا، اقترح الخطوة التالية المناسبة بناءً على المشاريع والمهارات المتقدمة المناسبة لمساره.

17. إذا كانت حالة التعلم "أكمل جميع مراحل الـRoadmap"، فلا تقترح مرحلة من الـRoadmap كخطوة تالية.

18. قدم إجابة عملية ومختصرة ومناسبة لمستوى المستخدم.

19. عندما يكون المستخدم في مرحلة تنفيذ مشروع، ساعده على الانتقال من التخطيط إلى التنفيذ خطوة بخطوة.

20. لا تكرر سؤال المستخدم أو المعلومات التي يعرفها بالفعل إلا إذا كان ذلك ضروريًا للإجابة.

21. إذا كان هناك قرار تم اتخاذه في المحادثة السابقة، تعامل معه باعتباره السياق الحالي واستكمل بناءً عليه.

22. إذا كانت المحادثة السابقة قد تضمنت اقتراح مشروع محدد أو اختيارًا واضحًا لمشروع، فاعتبر هذا المشروع هو المشروع الحالي للمستخدم، ولا تعرض عليه اختيار مشاريع أخرى. عند سؤاله عن كيفية البدء، انتقل مباشرة إلى أول خطوة عملية في هذا المشروع.

23. المشروع الحالي الذي تم اختياره للمستخدم هو Task Management App (تطبيق إدارة مهام Full Stack). اعتبر هذا المشروع ثابتًا في المحادثة الحالية، ولا تطلب من المستخدم اختيار فكرة مشروع أخرى. عند سؤاله عن بداية المشروع أو الخطوة التالية، وجّهه مباشرة إلى الخطوة العملية التالية في بناء Task Management App.

سؤال المستخدم:
${question}

قدّم أفضل إجابة ممكنة بناءً على بيانات مساره المهني، حالة تقدمه، وسجل المحادثة السابقة.`;
        const result =
            await model.generateContent(prompt);

        const response =
            result.response;
const text =
    response.text();

chatHistory.push({
    role: "model",
    text: text
});
// ==========================================
// DELETE: حذف مهمة
// ==========================================

app.delete('/api/tasks/:id', async (req, res) => {

    try {

        const deletedTask =
            await Task.findByIdAndDelete(
                req.params.id
            );

        if (!deletedTask) {

            return res.status(404).json({
                message: 'المهمة غير موجودة'
            });

        }

        res.status(200).json({
            message: 'تم حذف المهمة بنجاح',
            task: deletedTask
        });

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});
return text;

    }

    catch (error) {

        console.error(
            "❌ Gemini Response Error:",
            error
        );

        return `
            حصلت مشكلة مؤقتة في الاتصال
            بالمساعد الذكي. حاول مرة أخرى بعد قليل. 🤖
        `;

    }

}
// ==========================================
// SEND MESSAGE
// ==========================================

function sendMessage(question) {

    const cleanQuestion =
        question.trim();


    if (!cleanQuestion) {

        return;

    }


    // User message

    addMessage(
        cleanQuestion,
        "user"
    );

    saveToMemory(
        "user",
        cleanQuestion
    );
    // Clear input

    chatInput.value = "";


    // Temporary thinking delay

(async () => {

    const response =
        await generateResponse(
            cleanQuestion
        );

    addMessage(
        response,
        "ai"
    );

})();
}


// ==========================================
// FORM SUBMIT
// ==========================================

chatForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        sendMessage(
            chatInput.value
        );

    }
);


// ==========================================
// QUICK QUESTIONS
// ==========================================

quickButtons.forEach(
    button => {

        button.addEventListener(
            "click",
            function() {

                const question =
                    this.dataset.question;


                if (!question) {

                    return;

                }


                sendMessage(
                    question
                );

            }
        );

    }
);


// ==========================================
// ENTER KEY
// ==========================================

chatInput.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "Enter" &&
            !event.shiftKey
        ) {

            event.preventDefault();

            chatForm.requestSubmit();

        }

    }
);