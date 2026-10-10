// ==========================================
// MASAR AI V6
// Certificate System
// Stable DOM + PDF
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("🎓 Certificate System Starting...");

    // ==========================================
    // ELEMENTS
    // ==========================================

    const modal =
        document.getElementById("certificateModal");

    const openBtn =
        document.getElementById("certificateBtn");

    const closeBtn =
        document.getElementById("closeCertificate");

    const generateBtn =
        document.getElementById("generateCertificate");

    const printBtn =
        document.getElementById("printCertificate");

    const downloadBtn =
        document.getElementById("downloadCertificate");


    console.log(
        "Certificate Button:",
        openBtn
    );

    console.log(
        "Certificate Modal:",
        modal
    );


    // ==========================================
    // CHECK ELEMENTS
    // ==========================================

    if (!openBtn) {

        console.error(
            "❌ certificateBtn not found."
        );

    }

    if (!modal) {

        console.error(
            "❌ certificateModal not found."
        );

    }


    // ==========================================
    // GET CURRENT PROGRESS
    // ==========================================

    function getCurrentProgress() {

        const careerKey =
            localStorage.getItem(
                "selectedCareer"
            ) || "web";


        const progressKey =
            `masarProgress_${careerKey}`;


        const saved =
            localStorage.getItem(
                progressKey
            );


        if (!saved) {

            return {

                completed: [],

                percent: 0

            };

        }


        try {

            const data =
                JSON.parse(saved);


            return {

                completed:
                    Array.isArray(data.completed)
                        ? data.completed
                        : [],

                percent:
                    Number(data.percent) || 0

            };

        }

        catch (error) {

            console.error(
                "❌ Progress Read Error:",
                error
            );


            return {

                completed: [],

                percent: 0

            };

        }

    }


    // ==========================================
    // OPEN CERTIFICATE
    // ==========================================

    if (openBtn) {

        openBtn.addEventListener(
            "click",
            () => {

                console.log(
                    "🎓 Certificate Button Clicked"
                );


                const progress =
                    getCurrentProgress();


                console.log(
                    "Certificate Progress:",
                    progress
                );


                if (
                    Number(progress.percent) < 100
                ) {

                    alert(
                        "🎓 يجب إكمال المسار بنسبة 100% أولاً."
                    );

                    return;

                }


                if (!modal) {

                    console.error(
                        "❌ Certificate modal not found."
                    );

                    return;

                }


                modal.style.display =
                    "flex";


                console.log(
                    "🎓 Certificate Modal Opened"
                );

            }
        );

    }


    // ==========================================
    // CLOSE
    // ==========================================

    if (closeBtn) {

        closeBtn.addEventListener(
            "click",
            () => {

                if (modal) {

                    modal.style.display =
                        "none";

                }

            }
        );

    }


    // ==========================================
    // CLOSE OUTSIDE MODAL
    // ==========================================

    if (modal) {

        modal.addEventListener(
            "click",
            (event) => {

                if (
                    event.target === modal
                ) {

                    modal.style.display =
                        "none";

                }

            }
        );

    }


    // ==========================================
    // ESC KEY
    // ==========================================

    document.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key === "Escape" &&
                modal
            ) {

                modal.style.display =
                    "none";

            }

        }
    );


    // ==========================================
    // GENERATE CERTIFICATE
    // ==========================================

    if (generateBtn) {

        generateBtn.addEventListener(
            "click",
            () => {

                const progress =
                    getCurrentProgress();


                if (
                    Number(progress.percent) < 100
                ) {

                    alert(
                        "⚠️ يجب إكمال المسار بنسبة 100% أولاً."
                    );

                    return;

                }


                const nameInput =
                    document.getElementById(
                        "certificateUserName"
                    );


                const userName =
                    nameInput
                        ? nameInput.value.trim()
                        : "";


                if (!userName) {

                    alert(
                        "من فضلك اكتب اسمك أولاً."
                    );


                    if (nameInput) {

                        nameInput.focus();

                    }


                    return;

                }


                // ==================================
                // DATE
                // ==================================

                const today =
                    new Date();


                const date =
                    today.toLocaleDateString(
                        "ar-EG"
                    );


// ==================================
// STABLE CERTIFICATE ID
// ==================================

const careerKey =
    localStorage.getItem("selectedCareer") || "web";

const certificateStorageKey =
    `masarCertificate_${careerKey}_${userName
        .toLowerCase()
        .replace(/\s+/g, "_")}`;

let certificateData =
    localStorage.getItem(
        certificateStorageKey
    );

if (certificateData) {

    certificateData =
        JSON.parse(certificateData);

} else {

    certificateData = {

        id:
            "MASAR-" +
            careerKey.toUpperCase() +
            "-" +
            Date.now(),

        date: date,

        name: userName

    };

    localStorage.setItem(
        certificateStorageKey,
        JSON.stringify(certificateData)
    );

}

const certificateId =
    certificateData.id;
                    // ==================================
                // NAME
                // ==================================

                const certificateName =
                    document.getElementById(
                        "certificateName"
                    );


                if (certificateName) {

                    certificateName.textContent =
                        userName;

                }


                // ==================================
                // DATE
                // ==================================

                const certificateDate =
                    document.getElementById(
                        "certificateDate"
                    );


                if (certificateDate) {

                    certificateDate.textContent =
                        "تاريخ الإصدار: " +
                        date;

                }


                // ==================================
                // ID
                // ==================================

                const certificateID =
                    document.getElementById(
                        "certificateID"
                    );


                if (certificateID) {

                    certificateID.textContent =
                        "Certificate ID : " +
                        certificateId;

                }


                // ==================================
                // RESULT
                // ==================================

                const result =
                    document.getElementById(
                        "certificateResult"
                    );


                if (result) {

                    result.style.display =
                        "block";

                    result.style.visibility =
                        "visible";

                    result.style.opacity =
                        "1";

                }


                console.log(
                    "🎓 Certificate Generated:",
                    certificateId
                );

            }
        );

    }


    // ==========================================
    // PRINT
    // ==========================================

    if (printBtn) {

        printBtn.addEventListener(
            "click",
            () => {

                window.print();

            }
        );

    }


// ==========================================
// DOWNLOAD PDF
// ==========================================

if (downloadBtn) {

    downloadBtn.addEventListener(
        "click",
        async () => {

            const originalCertificate =
                document.querySelector(
                    ".certificate-paper"
                );


            if (!originalCertificate) {

                console.error(
                    "❌ Certificate paper not found."
                );

                return;

            }


            if (
                typeof html2pdf === "undefined"
            ) {

                alert(
                    "⚠️ خدمة تحميل PDF غير متاحة."
                );

                return;

            }


            try {

                console.log(
                    "📄 Preparing Certificate PDF..."
                );


                // ==================================
                // WAIT FOR FONTS
                // ==================================

                if (document.fonts) {

                    await document.fonts.ready;

                }


                // ==================================
                // CREATE PDF CONTAINER
                // ==================================

                const pdfContainer =
                    document.createElement("div");


                pdfContainer.style.position =
                    "absolute";

                pdfContainer.style.left =
                    "0";

                pdfContainer.style.top =
                    "0";

                pdfContainer.style.width =
                    "1120px";

                pdfContainer.style.background =
                    "#ffffff";

                pdfContainer.style.padding =
                    "20px";

                pdfContainer.style.boxSizing =
                    "border-box";

                pdfContainer.style.zIndex =
                    "999999";


                // ==================================
                // CLONE CERTIFICATE
                // ==================================

                const certificate =
                    originalCertificate.cloneNode(
                        true
                    );


                certificate.style.display =
                    "block";

                certificate.style.visibility =
                    "visible";

                certificate.style.opacity =
                    "1";

                certificate.style.position =
                    "relative";

                certificate.style.width =
                    "1080px";

                certificate.style.minHeight =
                    "740px";

                certificate.style.height =
                    "740px";

                certificate.style.margin =
                    "0";

                certificate.style.padding =
                    "70px 50px";

                certificate.style.background =
                    "#ffffff";

                certificate.style.color =
                    "#111827";

                certificate.style.boxSizing =
                    "border-box";

                certificate.style.overflow =
                    "hidden";


                // ==================================
                // ADD CERTIFICATE
                // ==================================

                pdfContainer.appendChild(
                    certificate
                );


                document.body.appendChild(
                    pdfContainer
                );


                // ==================================
                // FORCE RENDER
                // ==================================

                await new Promise(
                    resolve => {

                        requestAnimationFrame(
                            () => {

                                requestAnimationFrame(
                                    resolve
                                );

                            }
                        );

                    }
                );


                // ==================================
                // SMALL DELAY
                // ==================================

                await new Promise(
                    resolve =>
                        setTimeout(
                            resolve,
                            500
                        )
                );


                // ==================================
                // GET NAME
                // ==================================

                const nameElement =
                    certificate.querySelector(
                        "#certificateName"
                    );


                const userName =
                    nameElement &&
                    nameElement.textContent.trim()
                        ? nameElement.textContent.trim()
                        : "User";


                console.log(
                    "📄 PDF Name:",
                    userName
                );


                // ==================================
                // PDF OPTIONS
                // ==================================

                const options = {

                    margin: 0,

                    filename:
                        `Masar-AI-${userName}.pdf`,

                    image: {

                        type: "jpeg",

                        quality: 0.98

                    },

                    html2canvas: {

                        scale: 2,

                        useCORS: true,

                        allowTaint: true,

                        backgroundColor:
                            "#ffffff",

                        logging: false,

                        width: 1120,

                        height: 780,

                        windowWidth: 1120,

                        windowHeight: 780,

                        scrollX: 0,

                        scrollY: 0

                    },

                    jsPDF: {

                        unit: "mm",

                        format: "a4",

                        orientation:
                            "landscape",

                        compress: true

                    }

                };


                // ==================================
                // GENERATE PDF
                // ==================================

                await html2pdf()

                    .set(options)

                    .from(certificate)

                    .save();


                // ==================================
                // CLEANUP
                // ==================================

                pdfContainer.remove();


                console.log(
                    "📄 Certificate PDF Downloaded Successfully 🚀"
                );

            }


            catch (error) {

                console.error(
                    "❌ PDF Generation Error:",
                    error
                );


                const temp =
                    document.querySelector(
                        'body > div[style*="999999"]'
                    );


                if (temp) {

                    temp.remove();

                }


                alert(
                    "❌ حدث خطأ أثناء إنشاء ملف PDF. راجع Console."
                );

            }

        }
    );

}

    // ==========================================
    // READY
    // ==========================================

    console.log(
        "🎓 Certificate System Ready 🚀"
    );

});