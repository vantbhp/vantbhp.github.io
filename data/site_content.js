export const SITE_CONTENT = {
  en: {
    langLabel: "EN",
    nav: {
      research: "Research",
      architecture: "Architecture",
      benchmarks: "Benchmarks",
      artifacts: "Artifacts",
      cite: "Cite"
    },
    controls: {
      themeLight: "Light mode",
      themeDark: "Dark mode",
      langSwitch: "Switch to VI"
    },
    hero: {
      name: "Van Le",
      handle: "vantbhp",
      affiliation: "Independent AI Researcher · Open AI Research Portal",
      title: "Looped Multimodal Reasoning & Vietnamese Educational LLMs",
      summary:
        "Investigating depth-recurrent reasoning on open multimodal backbones with exact Stage-0 identity initialization, 3-teacher Socratic distillation, and reproducible evaluation for Vietnamese STEM education.",
      orcidId: "0009-0005-3514-106X",
      orcidUrl: "https://orcid.org/0009-0005-3514-106X",
      links: [
        {
          id: "orcid",
          label: "ORCID",
          url: "https://orcid.org/0009-0005-3514-106X"
        },
        {
          id: "github",
          label: "GitHub",
          url: "https://github.com/vantbhp"
        },
        {
          id: "huggingface",
          label: "Hugging Face",
          url: "https://huggingface.co/collections/vantbhp/vme-1-0"
        },
        {
          id: "zenodo",
          label: "Zenodo",
          url: "https://zenodo.org"
        },
        {
          id: "arxiv",
          label: "arXiv",
          url: "https://arxiv.org"
        }
      ]
    },
    metaCard: {
      heading: "Researcher Profile",
      items: [
        {
          label: "ORCID",
          value: "0009-0005-3514-106X",
          mono: true
        },
        {
          label: "Focus",
          value: "Looped Multimodal LLMs / Vietnamese Education",
          mono: false
        },
        {
          label: "Base Backbone",
          value: "google/gemma-4-12B",
          mono: true
        },
        {
          label: "Code License",
          value: "Apache-2.0",
          mono: true
        },
        {
          label: "Weights License",
          value: "Gemma Terms of Use",
          mono: false
        }
      ]
    },
    flagship: {
      heading: "Flagship Research",
      subtitle: "VME-1.0 · Depth-Recurrent Multimodal Model",
      title: "VME-1.0: Exact-Identity Looped Core Reasoning on Gemma-4-12B",
      thesis:
        "Reusing the middle 24 transformer layers via a zero-initialized residual gate unlocks deeper multimodal and STEM reasoning without adding parameters or breaking the pretrained distribution at initialization.",
      proofs: [
        {
          value: "0.0000",
          label: "Stage-0 Identity Equivalence",
          detail:
            "Exact abs_loss_diff and max_logit_abs_diff on google/gemma-4-12B BF16 at initialization (eval loss 7.6984, kv_cache_len = 30, alpha_step0_grad_norm = 0.1953)."
        },
        {
          value: "+14.0%",
          label: "Real Image VMMU Gain (Stage 1)",
          detail:
            "Accuracy on anvo25/vmmu real multimodal images improved from 21.0% to 35.0% after Stage 1 SFT, alongside tridm/VMLU rising from 62.5% to 65.0%."
        },
        {
          value: "5,288",
          label: "3-Teacher Consensus Traces",
          detail:
            "Verified STEM, Olympiad, and Socratic reasoning traces across 6 council waves with 100% guardrail pass rate, 0 CJK leaks, and 0% NXBGDVN or Canh Dieu PDFs."
        }
      ]
    },
    architecture: {
      heading: "Looped Architecture",
      subtitle:
        "12-24-12 Prelude-Core-Coda partitioning with Zero-Init Residual Gate, isolated Pass-1/Pass-2 Core KV caching, and a planned Stage-4 frozen-backbone Adaptive Depth Gate.",
      formulaLabel: "Zero-Init Residual Gate",
      formula: "h_pass2 = h_pass1 + tanh(α) * (Core(RMSNorm(h_pass1)) - h_pass1)",
      modes: {
        pass1: {
          label: "Pass-1 (Baseline)",
          depth: "48 layers (12 Prelude + 24 Core + 12 Coda)",
          kvNote: "Standard single-pass KV cache per layer",
          summary:
            "Runs Prelude, Core, and Coda once. When α = 0, tanh(α) = 0 guarantees bit-accurate Stage-0 identity equivalence with google/gemma-4-12B."
        },
        pass2: {
          label: "Pass-2 (Looped Core)",
          depth: "72 effective layers (12 + 24×2 + 12)",
          kvNote: "Isolated Pass-1 and Pass-2 Core KV caches",
          summary:
            "Re-applies the shared 24-layer Core via h_pass2 = h_pass1 + tanh(α) * (Core(RMSNorm(h_pass1)) - h_pass1) while isolating Pass-1 and Pass-2 Core KV caches."
        },
        adaptive: {
          label: "Adaptive Gate (Stage 4)",
          depth: "48 or 72 layers (token-routed)",
          kvNote: "Conditional Pass-2 Core KV allocation",
          summary:
            "Stage-4 frozen-backbone Adaptive Depth Gate designed to route straightforward tokens through Pass-1 and complex STEM derivations through Pass-2 (pending evaluation)."
        }
      }
    },
    benchmarks: {
      heading: "Verified Benchmarks",
      subtitle:
        "Measurements on 1x NVIDIA RTX PRO 6000 Blackwell 96GB (AWS us-east-2). Unmeasured stages are explicitly marked null and pending.",
      loading: "Loading benchmark telemetry...",
      empty: "No benchmark stages found.",
      error: "Unable to load benchmark data.",
      retryBtn: "Retry",
      cols: {
        stage: "Stage",
        model: "Checkpoint",
        alpha: "Gate α",
        vmlu: "VMLU (P1 / P2)",
        vmmu: "VMMU (P1 / P2)",
        sovereignty: "Sovereignty",
        cjk: "CJK Leaks",
        status: "Status"
      },
      statusLabels: {
        verified: "Verified",
        evaluating: "Evaluating",
        pending: "Pending"
      },
      chartTitle: "Stage-0 vs Stage-1 Verified Accuracy (Pass-1 & Pass-2)",
      chartNote:
        "Only measured checkpoints are plotted. Stage 2 DPO downstream scores and Stage 3–4 metrics remain null until evaluation finishes.",
      footnote:
        "Additional Stage 1 measurement: mini_eval improved from 38.0% (Pass-1) to 42.0% (Pass-2). Stage 2 DPO checkpoint records α = 0.01646 and is currently under evaluation."
    },
    artifacts: {
      heading: "Open Research Artifacts",
      subtitle:
        "Codebases, model checkpoints, multi-teacher Socratic traces, and Vietnamese territorial & curriculum benchmarks released under explicit dual-notice licensing.",
      items: [
        {
          id: "vme-code",
          name: "vantbhp/VME-1.0",
          category: "Code & Training Pipeline",
          license: "Apache-2.0",
          description:
            "Looped Prelude-Core-Coda architecture implementation, Stage-0 identity verification harness, SFT/DPO/GRPO training scripts, and evaluation runners.",
          url: "https://github.com/vantbhp/VME-1.0",
          ctaLabel: "View Repository"
        },
        {
          id: "vme-weights",
          name: "vantbhp/VME-1.0",
          category: "Model Weights (BF16 & 4-bit NF4)",
          license: "Gemma Terms of Use",
          description:
            "Open checkpoints derived from google/gemma-4-12B in full BF16 precision and 4-bit NF4 quantized weights with isolated Pass-1/Pass-2 Core KV support.",
          url: "https://huggingface.co/collections/vantbhp/vme-1-0",
          ctaLabel: "View Weights"
        },
        {
          id: "vme-dataset",
          name: "vantbhp/VME-1.0-STEM-Socratic-VN",
          category: "3-Teacher Consensus Dataset",
          license: "CC-BY-NC-4.0",
          description:
            "5,288 verified Vietnamese STEM, Olympiad, and Socratic tutoring traces generated across 6 waves with 100% guardrail pass rate, 0 CJK leaks, and 0% textbook PDF scraping.",
          url: "https://huggingface.co/collections/vantbhp/vme-1-0",
          ctaLabel: "View Dataset"
        },
        {
          id: "vn-sovereignty-eval",
          name: "vantbhp/vn-sovereignty-eval",
          category: "Evaluation Benchmark",
          license: "Apache-2.0",
          description:
            "Evaluation suite covering Vietnamese territorial sovereignty accuracy, the 2025 34-province administrative reform (Circular TT 17/2025), and Missing-RAG abstention.",
          url: "https://huggingface.co/collections/vantbhp/vme-1-0",
          ctaLabel: "View Benchmark"
        }
      ]
    },
    cite: {
      heading: "Citation & Legal Notice",
      subtitle:
        "Use the BibTeX entry below when referencing VME-1.0, the Zero-Init Residual Gate formulation, or vn-sovereignty-eval.",
      copyBtn: "Copy BibTeX",
      copiedBtn: "Copied",
      bibtex:
        "@misc{le2026vme1,\n  author       = {Le, Van},\n  title        = {{VME-1.0}: Looped Multimodal Reasoning for Vietnamese STEM Education on {Gemma-4-12B}},\n  year         = {2026},\n  howpublished = {\\url{https://github.com/vantbhp/VME-1.0}},\n  note         = {ORCID: 0009-0005-3514-106X; Hugging Face Collection: vantbhp/vme-1-0}\n}",
      legalNote:
        "Dual-Notice Licensing: Source code and vn-sovereignty-eval are licensed under Apache-2.0; VME-1.0 model weights are distributed under Gemma Terms of Use; VME-1.0-STEM-Socratic-VN is released under CC-BY-NC-4.0. Zero-PII & Decree 13/2023/ND-CP compliance: all datasets contain zero personal data and 0% NXBGDVN or Canh Dieu textbook PDFs."
    },
    footer: {
      copyright: "© 2026 Van Le (vantbhp) · ORCID 0009-0005-3514-106X",
      licenseNote: "Code: Apache-2.0 · Weights: Gemma Terms of Use · Dataset: CC-BY-NC-4.0",
      privacyNote: "Static research portal · Zero cookies · Zero PII (Decree 13/2023/ND-CP)"
    }
  },
  vi: {
    langLabel: "VI",
    nav: {
      research: "Nghiên cứu",
      architecture: "Kiến trúc",
      benchmarks: "Đánh giá",
      artifacts: "Tài nguyên",
      cite: "Trích dẫn"
    },
    controls: {
      themeLight: "Chế độ sáng",
      themeDark: "Chế độ tối",
      langSwitch: "Chuyển sang EN"
    },
    hero: {
      name: "Van Le",
      handle: "vantbhp",
      affiliation: "Nhà nghiên cứu AI Độc lập · Cổng Nghiên cứu AI Mở",
      title: "Suy luận Đa phương thức Lặp vòng & LLM Giáo dục Việt Nam",
      summary:
        "Nghiên cứu kiến trúc suy luận lặp theo chiều sâu trên mô hình nền tảng đa phương thức mở, với khởi tạo đồng nhất Stage-0 tất định, chưng cất Socratic 3 giáo viên và bộ đánh giá kiểm chứng cho giáo dục STEM tiếng Việt.",
      orcidId: "0009-0005-3514-106X",
      orcidUrl: "https://orcid.org/0009-0005-3514-106X",
      links: [
        {
          id: "orcid",
          label: "ORCID",
          url: "https://orcid.org/0009-0005-3514-106X"
        },
        {
          id: "github",
          label: "GitHub",
          url: "https://github.com/vantbhp"
        },
        {
          id: "huggingface",
          label: "Hugging Face",
          url: "https://huggingface.co/collections/vantbhp/vme-1-0"
        },
        {
          id: "zenodo",
          label: "Zenodo",
          url: "https://zenodo.org"
        },
        {
          id: "arxiv",
          label: "arXiv",
          url: "https://arxiv.org"
        }
      ]
    },
    metaCard: {
      heading: "Hồ sơ Nghiên cứu",
      items: [
        {
          label: "ORCID",
          value: "0009-0005-3514-106X",
          mono: true
        },
        {
          label: "Trọng tâm",
          value: "LLM Đa phương thức Lặp vòng / Giáo dục Việt Nam",
          mono: false
        },
        {
          label: "Mô hình gốc",
          value: "google/gemma-4-12B",
          mono: true
        },
        {
          label: "Giấy phép mã",
          value: "Apache-2.0",
          mono: true
        },
        {
          label: "Giấy phép trọng số",
          value: "Gemma Terms of Use",
          mono: false
        }
      ]
    },
    flagship: {
      heading: "Công trình Trọng tâm",
      subtitle: "VME-1.0 · Mô hình Đa phương thức Lặp chiều sâu",
      title: "VME-1.0: Suy luận Lõi Lặp vòng Đồng nhất Chính xác trên Gemma-4-12B",
      thesis:
        "Tái sử dụng khối 24 tầng giữa thông qua cổng dư khởi tạo bằng không giúp mở rộng chiều sâu suy luận đa phương thức và STEM mà không tăng số tham số hay làm lệch phân phối tiền huấn luyện ban đầu.",
      proofs: [
        {
          value: "0.0000",
          label: "Tương đương Đồng nhất Stage-0",
          detail:
            "Sai khác abs_loss_diff và max_logit_abs_diff bằng 0 tuyệt đối trên google/gemma-4-12B BF16 tại bước khởi tạo (eval loss 7.6984, kv_cache_len = 30, alpha_step0_grad_norm = 0.1953)."
        },
        {
          value: "+14.0%",
          label: "Tăng trưởng Ảnh thật VMMU (Stage 1)",
          detail:
            "Độ chính xác trên ảnh đa phương thức thật anvo25/vmmu tăng từ 21.0% lên 35.0% sau Stage 1 SFT; đồng thời tridm/VMLU tăng từ 62.5% lên 65.0%."
        },
        {
          value: "5,288",
          label: "Chuỗi Đồng thuận 3 Giáo viên",
          detail:
            "Dữ liệu suy luận STEM, Olympiad và Socratic đã kiểm chứng qua 6 đợt hội đồng với tỷ lệ đạt rào chắn 100%, 0 lỗi rò rỉ ký tự CJK và 0% PDF NXBGDVN hay Cánh Diều."
        }
      ]
    },
    architecture: {
      heading: "Kiến trúc Lặp vòng",
      subtitle:
        "Phân vùng 12-24-12 Prelude-Core-Coda với Cổng Dư Khởi tạo 0, tách biệt KV cache Lõi giữa Lượt 1 và Lượt 2, cùng Cổng Độ sâu Thích ứng trên xương sống đóng băng ở Stage 4.",
      formulaLabel: "Cổng Dư Khởi tạo 0 (Zero-Init Residual Gate)",
      formula: "h_pass2 = h_pass1 + tanh(α) * (Core(RMSNorm(h_pass1)) - h_pass1)",
      modes: {
        pass1: {
          label: "Lượt 1 (Cơ sở)",
          depth: "48 tầng (12 Prelude + 24 Core + 12 Coda)",
          kvNote: "KV cache đơn lượt chuẩn theo từng tầng",
          summary:
            "Thực thi tuần tự Prelude, Core và Coda một lần. Khi α = 0, tanh(α) = 0 bảo toàn chính xác trạng thái đồng nhất Stage-0 với google/gemma-4-12B."
        },
        pass2: {
          label: "Lượt 2 (Lõi lặp vòng)",
          depth: "72 tầng hiệu dụng (12 + 24×2 + 12)",
          kvNote: "Tách biệt hoàn toàn KV cache Lõi Lượt 1 và Lượt 2",
          summary:
            "Đưa trạng thái ẩn đi qua lại khối Core 24 tầng theo công thức h_pass2 = h_pass1 + tanh(α) * (Core(RMSNorm(h_pass1)) - h_pass1) với bộ nhớ KV Lõi tách biệt."
        },
        adaptive: {
          label: "Cổng Thích ứng (Stage 4)",
          depth: "48 hoặc 72 tầng (định tuyến theo token)",
          kvNote: "Cấp phát KV cache Lõi Lượt 2 có điều kiện",
          summary:
            "Cổng Độ sâu Thích ứng Stage 4 trên xương sống đóng băng, định tuyến truy vấn đơn giản qua Lượt 1 và chứng minh STEM phức tạp qua Lượt 2 (đang chờ đo)."
        }
      }
    },
    benchmarks: {
      heading: "Kết quả Đánh giá Thực nghiệm",
      subtitle:
        "Đo kiểm thực tế trên 1x NVIDIA RTX PRO 6000 Blackwell 96GB (AWS us-east-2). Các giai đoạn chưa đo được ghi nhận rõ ràng là null và đang chờ.",
      loading: "Đang tải dữ liệu đo kiểm...",
      empty: "Không tìm thấy giai đoạn đánh giá nào.",
      error: "Không thể tải dữ liệu đánh giá.",
      retryBtn: "Thử lại",
      cols: {
        stage: "Giai đoạn",
        model: "Phiên bản",
        alpha: "Cổng α",
        vmlu: "VMLU (L1 / L2)",
        vmmu: "VMMU (L1 / L2)",
        sovereignty: "Chủ quyền",
        cjk: "Rò rỉ CJK",
        status: "Trạng thái"
      },
      statusLabels: {
        verified: "Đã kiểm chứng",
        evaluating: "Đang đánh giá",
        pending: "Đang chờ"
      },
      chartTitle: "So sánh Độ chính xác Đã kiểm chứng Stage-0 và Stage-1 (Lượt 1 & Lượt 2)",
      chartNote:
        "Chỉ vẽ biểu đồ cho các phiên bản đã đo kiểm thực tế. Chỉ số downstream Stage 2 DPO và Stage 3–4 giữ nguyên giá trị null cho đến khi hoàn tất đo.",
      footnote:
        "Phép đo bổ sung tại Stage 1: mini_eval tăng từ 38.0% (Lượt 1) lên 42.0% (Lượt 2). Phiên bản Stage 2 DPO đã ghi nhận α = 0.01646 và đang trong quá trình đánh giá."
    },
    artifacts: {
      heading: "Tài nguyên Nghiên cứu Mở",
      subtitle:
        "Mã nguồn, trọng số mô hình, dữ liệu Socratic đa giáo viên và bộ chuẩn chủ quyền – chương trình giáo dục Việt Nam được phát hành theo cơ chế cấp phép kép minh bạch.",
      items: [
        {
          id: "vme-code",
          name: "vantbhp/VME-1.0",
          category: "Mã nguồn & Quy trình Huấn luyện",
          license: "Apache-2.0",
          description:
            "Mã nguồn kiến trúc lặp Prelude-Core-Coda, bộ kiểm định đồng nhất Stage-0, kịch bản huấn luyện SFT/DPO/GRPO và công cụ chạy đánh giá chuẩn.",
          url: "https://github.com/vantbhp/VME-1.0",
          ctaLabel: "Xem mã nguồn"
        },
        {
          id: "vme-weights",
          name: "vantbhp/VME-1.0",
          category: "Trọng số Mô hình (BF16 & 4-bit NF4)",
          license: "Gemma Terms of Use",
          description:
            "Các bản kiểm định phát triển từ google/gemma-4-12B ở định dạng BF16 đầy đủ và lượng tử hóa 4-bit NF4 với hỗ trợ KV cache Lõi Lượt 1/Lượt 2 tách biệt.",
          url: "https://huggingface.co/collections/vantbhp/vme-1-0",
          ctaLabel: "Xem trọng số"
        },
        {
          id: "vme-dataset",
          name: "vantbhp/VME-1.0-STEM-Socratic-VN",
          category: "Dữ liệu Đồng thuận 3 Giáo viên",
          license: "CC-BY-NC-4.0",
          description:
            "5,288 chuỗi suy luận STEM, Olympiad và gia sư Socratic tiếng Việt qua 6 đợt tạo mẫu: 100% đạt rào chắn, 0 lỗi rò rỉ CJK và 0% trích xuất PDF sách giáo khoa.",
          url: "https://huggingface.co/collections/vantbhp/vme-1-0",
          ctaLabel: "Xem bộ dữ liệu"
        },
        {
          id: "vn-sovereignty-eval",
          name: "vantbhp/vn-sovereignty-eval",
          category: "Bộ chuẩn Đánh giá",
          license: "Apache-2.0",
          description:
            "Bộ kiểm thử đánh giá độ chính xác về chủ quyền lãnh thổ Việt Nam, sắp xếp 34 đơn vị hành chính năm 2025 theo Thông tư TT 17/2025 và khả năng từ chối khi thiếu RAG.",
          url: "https://huggingface.co/collections/vantbhp/vme-1-0",
          ctaLabel: "Xem bộ chuẩn"
        }
      ]
    },
    cite: {
      heading: "Trích dẫn & Lưu ý Pháp lý",
      subtitle:
        "Sử dụng mục BibTeX dưới đây khi trích dẫn VME-1.0, công thức Zero-Init Residual Gate hoặc bộ chuẩn vn-sovereignty-eval.",
      copyBtn: "Sao chép BibTeX",
      copiedBtn: "Đã sao chép",
      bibtex:
        "@misc{le2026vme1,\n  author       = {Le, Van},\n  title        = {{VME-1.0}: Looped Multimodal Reasoning for Vietnamese STEM Education on {Gemma-4-12B}},\n  year         = {2026},\n  howpublished = {\\url{https://github.com/vantbhp/VME-1.0}},\n  note         = {ORCID: 0009-0005-3514-106X; Hugging Face Collection: vantbhp/vme-1-0}\n}",
      legalNote:
        "Thông báo Cấp phép Kép: Mã nguồn và vn-sovereignty-eval tuân theo giấy phép Apache-2.0; trọng số mô hình VME-1.0 phát hành theo Gemma Terms of Use; bộ dữ liệu VME-1.0-STEM-Socratic-VN tuân theo CC-BY-NC-4.0. Tuân thủ Nghị định 13/2023/NĐ-CP và nguyên tắc không dữ liệu cá nhân: toàn bộ dữ liệu không chứa PII và 0% PDF từ NXBGDVN hoặc Cánh Diều."
    },
    footer: {
      copyright: "© 2026 Van Le (vantbhp) · ORCID 0009-0005-3514-106X",
      licenseNote: "Mã nguồn: Apache-2.0 · Trọng số: Gemma Terms of Use · Dữ liệu: CC-BY-NC-4.0",
      privacyNote: "Cổng nghiên cứu tĩnh · Không cookie · Không dữ liệu cá nhân (Nghị định 13/2023/NĐ-CP)"
    }
  }
};
