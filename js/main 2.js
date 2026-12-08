/* =========================================================
   Portfolio Interactions — Nguyễn Hoàng Khương (88243020270)
   ========================================================= */

(function () {
    "use strict";

    var walkthroughs = [
        // Lab 08 — JavaScript 1: Language Foundations
        {
            lab: "lab08",
            labLabel: "Lab 08",
            code: "8.1",
            title: "Enabling / Disabling JavaScript",
            desc: "Kiểm tra trạng thái bật/tắt JavaScript trên trình duyệt với thẻ <script> và <noscript>.",
            href: "Lab08/lab08-walkthrough01.html"
        },
        {
            lab: "lab08",
            labLabel: "Lab 08",
            code: "8.2",
            title: "Embedded JavaScript",
            desc: "Nhúng JavaScript trực tiếp trong thẻ <head> và hiển thị hộp thoại alert('Hello World!').",
            href: "Lab08/lab08-walkthrough02.html"
        },
        {
            lab: "lab08",
            labLabel: "Lab 08",
            code: "8.3",
            title: "External JavaScript",
            desc: "Tách mã nguồn ra file ngoài js/hello.js, khai báo biến count và xuất nội dung bằng document.write().",
            href: "Lab08/lab08-walkthrough03.html"
        },
        {
            lab: "lab08",
            labLabel: "Lab 08",
            code: "8.4",
            title: "Using noscript",
            desc: "Bổ sung thông báo dự phòng bằng thẻ <noscript> khi trình duyệt tắt JavaScript.",
            href: "Lab08/lab08-walkthrough04.html"
        },
        {
            lab: "lab08",
            labLabel: "Lab 08",
            code: "8.5",
            title: "Using the Browser Console",
            desc: "Thực hành gỡ lỗi và ghi nhật ký ra Console với console.log(), console.warn() và console.error().",
            href: "Lab08/lab08-walkthrough05.html"
        },
        {
            lab: "lab08",
            labLabel: "Lab 08",
            code: "8.6",
            title: "Built-in JavaScript Objects",
            desc: "So sánh chuỗi nguyên thủy với đối tượng String (== vs ===), sử dụng đối tượng Date và Math.",
            href: "Lab08/lab08-walkthrough06.html"
        },
        {
            lab: "lab08",
            labLabel: "Lab 08",
            code: "8.7",
            title: "Arrays & Loops",
            desc: "Thao tác mảng với push()/unshift(), vòng lặp và điều kiện để dựng bảng lịch tháng 30 ngày.",
            href: "Lab08/lab08-walkthrough07.html"
        },
        {
            lab: "lab08",
            labLabel: "Lab 08",
            code: "8.8",
            title: "JavaScript Functions & Scope",
            desc: "Viết hàm outputBox(num) trả về chuỗi HTML, vòng lặp tạo thẻ div và tìm hiểu phạm vi biến.",
            href: "Lab08/lab08-walkthrough08.html"
        },
        {
            lab: "lab08",
            labLabel: "Lab 08",
            code: "8.9",
            title: "Functions as Objects",
            desc: "Truyền hàm ẩn danh (callback) làm tham số cho calculateTax() để tính tổng tiền kèm thuế.",
            href: "Lab08/lab08-walkthrough09.html"
        },
        {
            lab: "lab08",
            labLabel: "Lab 08",
            code: "8.10",
            title: "Creating JavaScript Objects",
            desc: "Tạo đối tượng bằng constructor function order(product, price, quantity) kèm phương thức output().",
            href: "Lab08/lab08-walkthrough10.html"
        },
        {
            lab: "lab08",
            labLabel: "Lab 08",
            code: "8.11",
            title: "Arrays of Objects",
            desc: "Quản lý mảng đối tượng Country, duyệt thuộc tính bằng vòng lặp for..in và hiển thị quốc kỳ.",
            href: "Lab08/lab08-walkthrough11.html"
        },

        // Lab 09 — JavaScript 2: DOM and Events
        {
            lab: "lab09",
            labLabel: "Lab 09",
            code: "9.1",
            title: "Basic DOM Selection",
            desc: "Truy xuất và thay đổi phần tử DOM qua getElementById, getElementsByClassName, querySelectorAll và style.",
            href: "Lab09/lab09-walkthrough01.html"
        },
        {
            lab: "lab09",
            labLabel: "Lab 09",
            code: "9.2",
            title: "DOM Family Relations",
            desc: "Duyệt childNodes, kiểm tra nodeType để phân biệt text node với element node và đổi màu nền thẻ.",
            href: "Lab09/lab09-walkthrough02.html"
        },
        {
            lab: "lab09",
            labLabel: "Lab 09",
            code: "9.3",
            title: "Modifying the DOM",
            desc: "Tạo phần tử mới bằng createElement/createTextNode, thêm vào DOM bằng appendChild và xóa bằng removeChild.",
            href: "Lab09/lab09-walkthrough03.html"
        },
        {
            lab: "lab09",
            labLabel: "Lab 09",
            code: "9.4",
            title: "Simple Event Handling",
            desc: "Đăng ký sự kiện click, mouseover, mouseout kết hợp CSS3 transition và setTimeout để ẩn/hiện nội dung.",
            href: "Lab09/lab09-walkthrough04.html"
        },
        {
            lab: "lab09",
            labLabel: "Lab 09",
            code: "9.5",
            title: "Responding to Load Events",
            desc: "Xử lý thời điểm tải DOM bằng window.addEventListener('load') để truy xuất phần tử an toàn.",
            href: "Lab09/lab09-walkthrough05.html"
        },
        {
            lab: "lab09",
            labLabel: "Lab 09",
            code: "9.6",
            title: "Debugging Events",
            desc: "Gắn sự kiện mouseover cho nhiều phần tử .movingDiv và kiểm tra đối tượng sự kiện e.target.id.",
            href: "Lab09/lab09-walkthrough06.html"
        },
        {
            lab: "lab09",
            labLabel: "Lab 09",
            code: "9.7",
            title: "Working With Forms",
            desc: "Tô sáng ô nhập liệu (#FFE393) khi focus và khôi phục nền trắng khi blur trên form đăng ký.",
            href: "Lab09/lab09-walkthrough07.html"
        },
        {
            lab: "lab09",
            labLabel: "Lab 09",
            code: "9.8",
            title: "Form Validation",
            desc: "Kiểm tra các trường rỗng khi submit form, chặn gửi bằng preventDefault() và hiển thị thông báo lỗi.",
            href: "Lab09/lab09-walkthrough08.html"
        },

        // Lab 10 — JavaScript 3: jQuery
        {
            lab: "lab10",
            labLabel: "Lab 10",
            code: "10.1",
            title: "Set up jQuery",
            desc: "Tích hợp thư viện jQuery từ CDN kèm cơ chế fallback tự động nạp bản cục bộ khi không có mạng.",
            href: "Lab10/lab10-walkthrough01.html"
        },
        {
            lab: "lab10",
            labLabel: "Lab 10",
            code: "10.2",
            title: "Basic Selectors",
            desc: "Sử dụng bộ chọn jQuery và các phương thức val(), html(), attr(), css(), addClass() ngắn gọn.",
            href: "Lab10/lab10-walkthrough02.html"
        },
        {
            lab: "lab10",
            labLabel: "Lab 10",
            code: "10.3",
            title: "Advanced Selectors",
            desc: "Áp dụng bộ chọn nâng cao như :nth-child(4n) và :contains('word') trên các trường biểu mẫu.",
            href: "Lab10/lab10-walkthrough03.html"
        },
        {
            lab: "lab10",
            labLabel: "Lab 10",
            code: "10.4",
            title: "jQuery Listeners",
            desc: "Nối chuỗi sự kiện .on('mousemove'), .on('mouseleave') và hủy lắng nghe với .off('mousemove').",
            href: "Lab10/lab10-walkthrough04.html"
        },
        {
            lab: "lab10",
            labLabel: "Lab 10",
            code: "10.5",
            title: "Inserting DOM Elements",
            desc: "Tạo phần tử <img> động bằng jQuery và chèn vào vị trí mong muốn với insertBefore().",
            href: "Lab10/lab10-walkthrough05.html"
        },
        {
            lab: "lab10",
            labLabel: "Lab 10",
            code: "10.6",
            title: "Simple jQuery Animation",
            desc: "Điều khiển hiệu ứng hiển thị hình ảnh bằng fadeIn, fadeOut, fadeToggle, slideDown, slideUp và slideToggle.",
            href: "Lab10/lab10-walkthrough06.html"
        },
        {
            lab: "lab10",
            labLabel: "Lab 10",
            code: "10.7",
            title: "More jQuery Animation (Popover)",
            desc: "Hiển thị ảnh phóng to kèm chú thích di chuyển theo con trỏ chuột và làm xám ảnh thu nhỏ khi hover.",
            href: "Lab10/lab10-walkthrough07.html"
        },
        {
            lab: "lab10",
            labLabel: "Lab 10",
            code: "10.8",
            title: "Complex Animations",
            desc: "Xây dựng chuỗi 3 hoạt ảnh .animate() chạy tuần tự thay đổi vị trí, độ mờ và chiều cao của #box.",
            href: "Lab10/lab10-walkthrough08.html"
        },
        {
            lab: "lab10",
            labLabel: "Lab 10",
            code: "10.9",
            title: "AJAX GET Requests",
            desc: "Gửi yêu cầu bất đồng bộ $.get() lấy dữ liệu thành phố JSON và hiển thị danh sách bằng $.each().",
            href: "Lab10/lab10-walkthrough09.html"
        }
    ];

    var state = {
        filter: "all",
        query: ""
    };

    var grid = document.getElementById("walkthroughGrid");
    var resultsInfo = document.getElementById("resultsInfo");
    var filterTabs = document.querySelectorAll(".filter-tab");
    var searchInput = document.getElementById("searchInput");

    function escapeHtml(text) {
        return String(text)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function renderCards() {
        var q = state.query.trim().toLowerCase();
        var filtered = walkthroughs.filter(function (item) {
            var matchesLab = state.filter === "all" || item.lab === state.filter;
            if (!matchesLab) return false;
            if (!q) return true;
            var haystack = (item.labLabel + " " + item.code + " " + item.title + " " + item.desc + " " + item.href).toLowerCase();
            return haystack.indexOf(q) !== -1;
        });

        resultsInfo.textContent = "Đang hiển thị " + filtered.length + " / " + walkthroughs.length + " bài thực hành";

        if (filtered.length === 0) {
            grid.innerHTML =
                '<div class="empty-state">' +
                '<p>Không tìm thấy bài walkthrough nào khớp với từ khóa <strong>"' + escapeHtml(state.query) + '"</strong>.</p>' +
                "</div>";
            return;
        }

        grid.innerHTML = filtered.map(function (item) {
            return (
                '<article class="wt-card">' +
                    '<div class="wt-card-head">' +
                        '<span class="lab-pill ' + item.lab + '">' + item.labLabel + "</span>" +
                        '<span class="wt-code">Exercise ' + item.code + "</span>" +
                    "</div>" +
                    "<h4>" + escapeHtml(item.title) + "</h4>" +
                    "<p>" + escapeHtml(item.desc) + "</p>" +
                    '<div class="wt-card-footer">' +
                        '<a class="wt-link" href="' + item.href + '" target="_blank" rel="noopener">Mở bài &rarr;</a>' +
                        '<button type="button" class="wt-preview-btn" data-href="' + item.href + '" data-title="' + escapeHtml(item.labLabel + " — " + item.code + ": " + item.title) + '">Xem nhanh</button>' +
                    "</div>" +
                "</article>"
            );
        }).join("");
    }

    function setActiveFilter(filterValue) {
        state.filter = filterValue;
        filterTabs.forEach(function (tab) {
            var isActive = tab.getAttribute("data-filter") === filterValue;
            tab.classList.toggle("active", isActive);
            tab.setAttribute("aria-selected", isActive ? "true" : "false");
        });
        renderCards();
    }

    filterTabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
            setActiveFilter(tab.getAttribute("data-filter"));
        });
    });

    document.querySelectorAll(".jump-filter").forEach(function (btn) {
        btn.addEventListener("click", function () {
            setActiveFilter(btn.getAttribute("data-filter"));
            var section = document.getElementById("ket-qua");
            if (section) {
                section.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    searchInput.addEventListener("input", function (e) {
        state.query = e.target.value;
        renderCards();
    });

    // Quick Preview Modal
    var modal = document.getElementById("previewModal");
    var modalTitle = document.getElementById("modalTitle");
    var modalPath = document.getElementById("modalPath");
    var modalFrame = document.getElementById("modalFrame");
    var modalOpenNew = document.getElementById("modalOpenNew");
    var modalClose = document.getElementById("modalClose");

    function openPreview(href, title) {
        modalTitle.textContent = title;
        modalPath.textContent = href;
        modalOpenNew.setAttribute("href", href);
        modalFrame.setAttribute("src", href);
        modal.classList.add("open");
        document.body.style.overflow = "hidden";
    }

    function closePreview() {
        modal.classList.remove("open");
        modalFrame.setAttribute("src", "about:blank");
        document.body.style.overflow = "";
    }

    grid.addEventListener("click", function (e) {
        var btn = e.target.closest(".wt-preview-btn");
        if (!btn) return;
        openPreview(btn.getAttribute("data-href"), btn.getAttribute("data-title"));
    });

    modalClose.addEventListener("click", closePreview);
    modal.addEventListener("click", function (e) {
        if (e.target === modal) closePreview();
    });
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && modal.classList.contains("open")) {
            closePreview();
        }
    });

    // Theme Toggle (Light / Dark)
    var themeToggle = document.getElementById("themeToggle");
    var themeIcon = document.getElementById("themeIcon");

    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        try {
            localStorage.setItem("portfolio-theme", theme);
        } catch (err) {
            // ignore storage errors in restricted contexts
        }
        if (theme === "dark") {
            themeIcon.innerHTML =
                '<circle cx="12" cy="12" r="5"></circle>' +
                '<line x1="12" y1="1" x2="12" y2="3"></line>' +
                '<line x1="12" y1="21" x2="12" y2="23"></line>' +
                '<line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>' +
                '<line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>' +
                '<line x1="1" y1="12" x2="3" y2="12"></line>' +
                '<line x1="21" y1="12" x2="23" y2="12"></line>' +
                '<line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>' +
                '<line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';
        } else {
            themeIcon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
        }
    }

    var savedTheme = "light";
    try {
        savedTheme = localStorage.getItem("portfolio-theme") || "light";
    } catch (err) {
        savedTheme = "light";
    }
    applyTheme(savedTheme);

    themeToggle.addEventListener("click", function () {
        var current = document.documentElement.getAttribute("data-theme") || "light";
        applyTheme(current === "dark" ? "light" : "dark");
    });

    // Mobile Menu Toggle
    var menuToggle = document.getElementById("menuToggle");
    var navLinks = document.getElementById("navLinks");

    menuToggle.addEventListener("click", function () {
        var isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    // Scroll Reveal & Active Nav & Back-to-top
    var revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in-view");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealEls.forEach(function (el) {
            observer.observe(el);
        });
    } else {
        revealEls.forEach(function (el) {
            el.classList.add("in-view");
        });
    }

    var backToTop = document.getElementById("backToTop");
    var sections = document.querySelectorAll("main section[id]");
    var navAnchors = navLinks.querySelectorAll("a");

    function onScroll() {
        var scrollY = window.scrollY || window.pageYOffset;
        backToTop.classList.toggle("visible", scrollY > 360);

        var currentId = "gioi-thieu";
        sections.forEach(function (sec) {
            if (scrollY >= sec.offsetTop - 140) {
                currentId = sec.getAttribute("id");
            }
        });
        navAnchors.forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("href") === "#" + currentId);
        });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Initial render
    renderCards();
    onScroll();
})();
