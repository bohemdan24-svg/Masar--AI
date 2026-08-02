// ==========================================
// MASAR AI V4
// Certificate System
// ==========================================

const modal =
document.getElementById("certificateModal");

const openBtn =
document.getElementById("certificateBtn");

console.log("modal =", modal);
console.log("button =", openBtn);

const closeBtn =
document.getElementById("closeCertificate");

const generateBtn =
document.getElementById("generateCertificate");

if(openBtn){

    openBtn.onclick = ()=>{

        modal.style.display = "flex";

    };

}

if(closeBtn){

    closeBtn.onclick = ()=>{

        modal.style.display = "none";

    };

}

if(generateBtn){

    generateBtn.onclick = ()=>{

        const userName =
        document
        .getElementById("userName")
        .value
        .trim();

        if(userName === ""){

            alert("من فضلك اكتب اسمك أولاً.");

            return;

        }

const today = new Date();

const date =
today.toLocaleDateString("ar-EG");

const certificateId =
"MASAR-" + Date.now();

document.getElementById("certificateName").textContent =
userName;

document.getElementById("certificateDate").textContent =
"تاريخ الإصدار: " + date;

document.getElementById("certificateID").textContent =
"Certificate ID : " + certificateId;

document.getElementById("certificateResult").style.display =
"block";
    };

}

console.log(document.getElementById("certificateModal"));


// ==========================================
// PRINT CERTIFICATE
// ==========================================

const printBtn =
document.getElementById("printCertificate");

if(printBtn){

    printBtn.onclick = ()=>{

        window.print();

    };

}


// ==========================================
// DOWNLOAD PDF
// ==========================================

const downloadBtn =
document.getElementById("downloadCertificate");

if(downloadBtn){

    downloadBtn.onclick = ()=>{

        const element =
        document.getElementById("certificateResult");

        const userName =
        document.getElementById("certificateName").textContent || "User";

        const options = {

            margin:0.5,

            filename:`Masar-AI-${userName}.pdf`,

            image:{
                type:"jpeg",
                quality:1
            },

            html2canvas:{
                scale:2
            },

            jsPDF:{
                unit:"in",
                format:"a4",
                orientation:"landscape"
            }

        };

        html2pdf()
        .set(options)
        .from(element)
        .save();

    };

}