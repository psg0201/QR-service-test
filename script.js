
const translations = {

    // 한국어
    ko: {
        company: "한국도로공사",
        title: "시설 이용 안내",
        description:
            "안전하고 편리한 시설 이용을 위해 안내사항을 확인해 주세요.",
        contactTitle: "문의 및 불편사항",
        contactDescription:
            "시설 이용 중 불편사항이나 문의사항이 있으시면 아래 연락처로 문의해 주세요.",
        callText: "☎ 전화 문의"
    },

    // 영어
    en: {
        company: "Korea Expressway Corporation",
        title: "Facility Information",
        description:
            "Please read the information for safe and convenient use.",
        contactTitle: "Questions & Assistance",
        contactDescription:
            "If you need assistance, please contact us using the number below.",
        callText: "☎ Call us"
    },

    // 일본어
    ja: {
        company: "韓国道路公社",
        title: "施設利用案内",
        description:
            "安全で快適にご利用いただくため、案内をご確認ください。",
        contactTitle: "お問い合わせ",
        contactDescription:
            "ご不明な点がございましたら、下記までお問い合わせください。",
        callText: "☎ 電話で問い合わせ"
    },

    // 중국어
    zh: {
        company: "韩国道路公社",
        title: "设施使用指南",
        description:
            "为了安全、便捷地使用设施，请阅读以下说明。",
        contactTitle: "咨询与帮助",
        contactDescription:
            "如有任何疑问，请拨打以下联系电话。",
        callText: "☎ 电话咨询"
    }
};


// 언어 변경 함수
function changeLanguage(lang) {

    const selected = translations[lang];

    if (!selected) return;

    // 화면의 텍스트 변경
    Object.entries(selected).forEach(([id, value]) => {
        document.getElementById(id).textContent = value;
    });

    // 브라우저 언어 속성 변경
    document.documentElement.lang = lang;

    // 브라우저 탭 제목 변경
    document.title = selected.company + " - " + selected.title;

    // 선택된 언어 버튼 색상 변경
    document.querySelectorAll(".lang-btn").forEach(button => {

        const isActive = button.dataset.lang === lang;

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", isActive);
    });
}

// 초기 언어 설정
changeLanguage("ko");
