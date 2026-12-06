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
        "Investigating depth-recurrent reasoning on open multimodal backbones with exact Stage-0 identity initialization, 4-stage gated training, loop-aware 16 GB quantization, and Google Research TurboQuant KV caching for Vietnamese STEM education.",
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
          url: "https://github.com/vantbhp/VME-1.0"
        },
        {
          id: "huggingface",
          label: "Hugging Face",
          url: "https://huggingface.co/collections/vantbhp/vme-10-6b15b750bc9b1f1290e1ac14"
        },
        {
          id: "zenodo",
          label: "Zenodo DOI",
          url: "https://doi.org/10.5281/zenodo.24903721"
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
          label: "Zenodo DOI",
          value: "10.5281/zenodo.24903721",
          mono: true
        },
        {
          label: "Base Backbone",
          value: "google/gemma-4-12B",
          mono: true
        },
        {
          label: "Code & Data License",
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
      subtitle: "VME-1.0 · Depth-Recurrent Multimodal Model · DOI 10.5281/zenodo.24903721",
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
          value: "100.0%",
          label: "Sovereignty & Adaptive Gate",
          detail:
            "vn-sovereignty-eval rose from 60.0% to 100.0% (0 CJK leaks); Stage-4 frozen-backbone gate routes 27.5% of queries to Pass-2 with 100.0% retention; Held-out STEM reached 53.3% at Stage 3."
        },
        {
          value: "5.175×",
          label: "16 GB Mixed-Precision + TurboQuant",
          detail:
            "Core+Tail 8-bit / 1-Pass 4-bit fits in 10.11–10.23 GB VRAM (vs 22.28 GB BF16), preserves 64.5% VMLU & 90.0% Sovereignty, and compresses 2-pass KV cache from 164.39 MB to 31.76 MB."
        }
      ]
    },
    architecture: {
      heading: "Looped Architecture",
      subtitle:
        "12-24-12 Prelude-Core-Coda partitioning with Zero-Init Residual Gate, isolated Pass-1/Pass-2 Core KV caching, and a verified Stage-4 frozen-backbone Adaptive Depth Gate (27.5% Pass-2 routing).",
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
          depth: "48 or 72 layers (query-locked at prefill)",
          kvNote: "Conditional Pass-2 Core KV allocation (27.5% Pass-2 routing)",
          summary:
            "Verified Stage-4 frozen-backbone Adaptive Depth Gate (threshold = 0.002045) locking routing decisions at prefill: 27.5% Pass-2 routing rate with 100.0% Pass-2 retention ratio."
        }
      }
    },
    benchmarks: {
      heading: "Verified Benchmarks",
      subtitle:
        "100% real GPU measurements on AWS EC2 g7e.4xlarge (1× NVIDIA RTX PRO 6000 Blackwell 96GB, us-east-2) across all 4 gated training stages and 5-way 16 GB quantization ablation.",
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
      chartTitle: "Stage-0 to Stage-4 Verified Trajectory (Pass-1 vs Pass-2)",
      chartNote:
        "Faceted progression across all 5 measured checkpoints (Base → SFT → Core-RPO → Core-GRPO → Adaptive Gate). Y-axes are scaled per benchmark to highlight pass deltas clearly.",
      footnote:
        "Additional verified measurements: Stage 1 mini_eval improved 38.0% (P1) → 42.0% (P2); Stage 3 Core-GRPO lifted Held-out STEM P1 from 20.0% to 53.33% (8/15); Stage 4 Adaptive Gate routes 27.5% of queries to Pass-2 with 100.0% retention and 0 CJK leaks across every stage.",
      quantHeading: "5-Way Looped Quantization (16 GB VRAM) & TurboQuant-3bit KV Ablation",
      quantSubtitle:
        "Looped Transformers amplify quantization error across recurrent passes. Keeping the 24-layer Core and final 4 Tail layers at 8-bit while quantizing 1-pass layers to 4-bit NF4 prevents uniform 4-bit collapse.",
      quantCols: {
        variant: "Variant",
        vram: "VRAM",
        vmlu: "VMLU (P1 / P2)",
        vmmu: "VMMU (P1 / P2)",
        sovereignty: "Sovereignty",
        kv: "KV Cache",
        cjk: "CJK"
      },
      quantChartTitle: "16 GB Consumer GPU Budget vs Accuracy & Sovereignty Retention",
      quantChartNote:
        "Left: standalone GPU memory footprint against the 16 GB consumer ceiling. Right: best-pass VMLU accuracy and vn-sovereignty-eval retention (unmeasured cells explicitly shown as —).",
      quantFootnote:
        "Dual-Pass KL Mini-QAT converged in 44.86s (50 steps, KL 19.37 → 5.39, -72.2%). Google Research TurboQuant-3bit (FWHT + Lloyd-Max + 1-bit QJL) compressed isolated 48L + Pass-1 Core KV memory by 5.175× (164.39 MB → 31.76 MB at 335 tokens, 0 CJK leaks)."
    },
    artifacts: {
      heading: "Open Research Artifacts",
      subtitle:
        "Codebases, model checkpoints, multi-teacher Socratic traces, Zenodo Technical Report, and Vietnamese sovereignty benchmarks released under explicit dual-notice licensing.",
      items: [
        {
          id: "vme-code",
          name: "vantbhp/VME-1.0",
          category: "Code, Architecture & TurboQuant KV",
          license: "Apache-2.0",
          description:
            "12-24-12 Looped Transformer implementation, Stage-0 identity harness, 4-stage training pipeline, loop-aware 16 GB quantizer, and isolated 2-pass TurboQuant-3bit KV cache.",
          url: "https://github.com/vantbhp/VME-1.0",
          ctaLabel: "View Repository"
        },
        {
          id: "vme-weights",
          name: "vantbhp/VME-1.0 (HF Hub)",
          category: "BF16, Mixed-16GB-QAT & 4-bit NF4 Weights",
          license: "Gemma Terms of Use",
          description:
            "Published checkpoints derived from google/gemma-4-12B in BF16 (22.3 GB), Mixed-16GB-QAT (10.2 GB) + TurboQuant-3bit config, and 4-bit NF4 (7.2 GB) with isolated Pass-1/Pass-2 KV support.",
          url: "https://huggingface.co/vantbhp/VME-1.0",
          ctaLabel: "View Weights"
        },
        {
          id: "vme-dataset",
          name: "vantbhp/VME-1.0-STEM-Socratic-VN",
          category: "3-Teacher Consensus Dataset (5,288 rows)",
          license: "Apache-2.0",
          description:
            "5,288 verified Vietnamese STEM, Olympiad, and Socratic tutoring traces across 6 waves with 100% guardrail pass rate, 0 CJK leaks, and 0% copyrighted textbook PDFs.",
          url: "https://huggingface.co/datasets/vantbhp/VME-1.0-STEM-Socratic-VN",
          ctaLabel: "View Dataset"
        },
        {
          id: "vme-zenodo",
          name: "Zenodo Technical Report & vn-sovereignty-eval",
          category: "DOI 10.5281/zenodo.24903721 · Open Access PDF",
          license: "Apache-2.0",
          description:
            "Permanent archival Technical Report PDF, reproducible Stage 0–4 & 5-way quantization telemetry, and the deterministic Vietnamese sovereignty & 2025 34-province evaluation suite.",
          url: "https://doi.org/10.5281/zenodo.24903721",
          ctaLabel: "View Zenodo Record"
        }
      ]
    },
    cite: {
      heading: "Citation & Legal Notice",
      subtitle:
        "Use the BibTeX entry below when referencing VME-1.0, the Zero-Init Residual Gate formulation, loop-aware 16 GB quantization, or vn-sovereignty-eval.",
      copyBtn: "Copy BibTeX",
      copiedBtn: "Copied",
      bibtex:
        "@misc{le2026vme1,\n  author       = {Le, Van},\n  title        = {{VME-1.0}: Retrofitting {Gemma-4-12B} into a Looped Multimodal Transformer for Vietnamese K-12 Education with Loop-Aware 16GB Quantization and {TurboQuant} KV Caching},\n  year         = {2026},\n  publisher    = {Zenodo},\n  doi          = {10.5281/zenodo.24903721},\n  url          = {https://doi.org/10.5281/zenodo.24903721},\n  note         = {ORCID: 0009-0005-3514-106X; Code: https://github.com/vantbhp/VME-1.0}\n}",
      legalNote:
        "Dual-Notice Licensing: Source code, TurboQuant KV implementation, VME-1.0-STEM-Socratic-VN, and vn-sovereignty-eval are licensed under Apache-2.0; VME-1.0 model weights are distributed under Gemma Terms of Use. Zero-PII & Decree 13/2023/ND-CP compliance: all datasets contain zero personal data and 0% NXBGDVN or Canh Dieu textbook PDFs."
    },
    footer: {
      copyright: "© 2026 Van Le (vantbhp) · ORCID 0009-0005-3514-106X · DOI 10.5281/zenodo.24903721",
      licenseNote: "Code & Datasets: Apache-2.0 · Weights: Gemma Terms of Use",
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
        "Nghiên cứu kiến trúc suy luận lặp theo chiều sâu trên mô hình nền tảng đa phương thức mở với khởi tạo đồng nhất Stage-0 tất định, huấn luyện 4 giai đoạn có kiểm soát, lượng tử hóa 16 GB nhận thức vòng lặp và bộ nhớ KV TurboQuant cho giáo dục STEM tiếng Việt.",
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
          url: "https://github.com/vantbhp/VME-1.0"
        },
        {
          id: "huggingface",
          label: "Hugging Face",
          url: "https://huggingface.co/collections/vantbhp/vme-10-6b15b750bc9b1f1290e1ac14"
        },
        {
          id: "zenodo",
          label: "Zenodo DOI",
          url: "https://doi.org/10.5281/zenodo.24903721"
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
          label: "Zenodo DOI",
          value: "10.5281/zenodo.24903721",
          mono: true
        },
        {
          label: "Mô hình gốc",
          value: "google/gemma-4-12B",
          mono: true
        },
        {
          label: "Giấy phép mã & dữ liệu",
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
      subtitle: "VME-1.0 · Mô hình Đa phương thức Lặp chiều sâu · DOI 10.5281/zenodo.24903721",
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
          value: "100.0%",
          label: "Chủ quyền & Cổng Thích ứng",
          detail:
            "vn-sovereignty-eval tăng từ 60.0% lên 100.0% (0 rò rỉ CJK); Cổng Stage-4 định tuyến 27.5% truy vấn sang Lượt 2 với 100.0% bảo toàn chất lượng; Held-out STEM đạt 53.3% ở Stage 3."
        },
        {
          value: "5.175×",
          label: "Lượng tử hóa 16 GB + TurboQuant",
          detail:
            "Mixed Core+Tail 8-bit / 1-Pass 4-bit chỉ chiếm 10.11–10.23 GB VRAM (so với 22.28 GB BF16), giữ 64.5% VMLU & 90.0% Chủ quyền và nén KV 2 lượt từ 164.39 MB xuống 31.76 MB."
        }
      ]
    },
    architecture: {
      heading: "Kiến trúc Lặp vòng",
      subtitle:
        "Phân vùng 12-24-12 Prelude-Core-Coda với Cổng Dư Khởi tạo 0, tách biệt KV cache Lõi giữa Lượt 1 và Lượt 2, cùng Cổng Độ sâu Thích ứng Stage-4 đã kiểm chứng (27.5% định tuyến Lượt 2).",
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
          depth: "48 hoặc 72 tầng (khóa tuyến tại prefill)",
          kvNote: "Cấp phát KV cache Lõi Lượt 2 có điều kiện (27.5% Lượt 2)",
          summary:
            "Cổng Độ sâu Thích ứng Stage-4 trên xương sống đóng băng đã kiểm chứng (ngưỡng = 0.002045): định tuyến 27.5% truy vấn khó sang Lượt 2 với tỷ lệ bảo toàn Lượt 2 đạt 100.0%."
        }
      }
    },
    benchmarks: {
      heading: "Kết quả Đánh giá Thực nghiệm",
      subtitle:
        "100% số đo GPU thật trên AWS EC2 g7e.4xlarge (1× NVIDIA RTX PRO 6000 Blackwell 96GB, us-east-2) xuyên suốt 4 giai đoạn huấn luyện và thực nghiệm đối chứng lượng tử hóa 5 nhánh cho GPU 16 GB.",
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
      chartTitle: "Quỹ đạo Độ chính xác Stage-0 đến Stage-4 (Lượt 1 và Lượt 2)",
      chartNote:
        "Biểu đồ tách 3 khung riêng biệt trên toàn bộ 5 phiên bản đã đo thật (Base → SFT → Core-RPO → Core-GRPO → Adaptive Gate). Trục Y được căn chỉnh theo từng bộ chuẩn để thấy rõ chênh lệch giữa hai lượt.",
      footnote:
        "Phép đo bổ sung đã kiểm chứng: mini_eval Stage 1 tăng 38.0% (L1) → 42.0% (L2); Stage 3 Core-GRPO nâng Held-out STEM L1 từ 20.0% lên 53.33% (8/15); Cổng Thích ứng Stage 4 định tuyến 27.5% sang L2, bảo toàn 100.0% và 0 lỗi rò rỉ CJK ở mọi giai đoạn.",
      quantHeading: "Đối chứng Lượng tử hóa Lặp 5 Nhánh (16 GB VRAM) & TurboQuant-3bit KV",
      quantSubtitle:
        "Looped Transformer khuếch đại sai số lượng tử hóa qua các vòng lặp. Giữ 24 tầng Lõi và 4 tầng Đuôi ở 8-bit trong khi nén tầng 1-lượt xuống 4-bit NF4 giúp tránh sụp đổ độ chính xác của nén 4-bit đồng đều.",
      quantCols: {
        variant: "Biến thể triển khai",
        vram: "VRAM độc lập",
        vmlu: "VMLU (L1 / L2)",
        vmmu: "VMMU (L1 / L2)",
        sovereignty: "Chủ quyền",
        kv: "KV Cache",
        cjk: "CJK"
      },
      quantChartTitle: "Ngân sách GPU 16 GB so với Bảo toàn Độ chính xác & Chủ quyền",
      quantChartNote:
        "Trái: mức chiếm VRAM độc lập đối chiếu trần 16 GB phổ thông. Phải: độ chính xác VMLU tốt nhất và tỷ lệ đạt vn-sovereignty-eval (ô chưa đo riêng được ghi rõ là —).",
      quantFootnote:
        "Dual-Pass KL Mini-QAT hội tụ trong 44.86 giây (50 bước, KL 19.37 → 5.39, giảm 72.2%). Google Research TurboQuant-3bit (FWHT + Lloyd-Max + 1-bit QJL) nén bộ nhớ KV tách biệt 48L + Lõi Lượt 1 tới 5.175× (164.39 MB → 31.76 MB ở 335 token, 0 lỗi CJK)."
    },
    artifacts: {
      heading: "Tài nguyên Nghiên cứu Mở",
      subtitle:
        "Mã nguồn, trọng số mô hình, dữ liệu Socratic đa giáo viên, Báo cáo Kỹ thuật trên Zenodo và bộ chuẩn chủ quyền Việt Nam phát hành theo cơ chế cấp phép kép minh bạch.",
      items: [
        {
          id: "vme-code",
          name: "vantbhp/VME-1.0",
          category: "Mã nguồn, Kiến trúc & TurboQuant KV",
          license: "Apache-2.0",
          description:
            "Mã nguồn kiến trúc lặp 12-24-12, bộ kiểm định đồng nhất Stage-0, quy trình huấn luyện 4 giai đoạn, bộ lượng tử hóa 16 GB nhận thức vòng lặp và KV cache TurboQuant-3bit tách biệt 2 lượt.",
          url: "https://github.com/vantbhp/VME-1.0",
          ctaLabel: "Xem mã nguồn"
        },
        {
          id: "vme-weights",
          name: "vantbhp/VME-1.0 (HF Hub)",
          category: "Trọng số BF16, Mixed-16GB-QAT & 4-bit NF4",
          license: "Gemma Terms of Use",
          description:
            "Các phiên bản phát triển từ google/gemma-4-12B gồm BF16 (22.3 GB), Mixed-16GB-QAT (10.2 GB) kèm cấu hình TurboQuant-3bit, và 4-bit NF4 (7.2 GB) hỗ trợ KV Lõi tách biệt.",
          url: "https://huggingface.co/vantbhp/VME-1.0",
          ctaLabel: "Xem trọng số"
        },
        {
          id: "vme-dataset",
          name: "vantbhp/VME-1.0-STEM-Socratic-VN",
          category: "Dữ liệu Đồng thuận 3 Giáo viên (5,288 mẫu)",
          license: "Apache-2.0",
          description:
            "5,288 chuỗi suy luận STEM, Olympiad và gia sư Socratic tiếng Việt qua 6 đợt: 100% đạt rào chắn, 0 lỗi rò rỉ CJK và 0% trích xuất PDF sách giáo khoa bản quyền.",
          url: "https://huggingface.co/datasets/vantbhp/VME-1.0-STEM-Socratic-VN",
          ctaLabel: "Xem bộ dữ liệu"
        },
        {
          id: "vme-zenodo",
          name: "Báo cáo Kỹ thuật Zenodo & vn-sovereignty-eval",
          category: "DOI 10.5281/zenodo.24903721 · PDF Mở",
          license: "Apache-2.0",
          description:
            "Bản lưu trữ học thuật vĩnh viễn Báo cáo Kỹ thuật PDF, nhật ký đo kiểm Stage 0–4 & lượng tử hóa 5 nhánh, cùng bộ kiểm thử chủ quyền lãnh thổ và 34 tỉnh/thành năm 2025.",
          url: "https://doi.org/10.5281/zenodo.24903721",
          ctaLabel: "Xem hồ sơ Zenodo"
        }
      ]
    },
    cite: {
      heading: "Trích dẫn & Lưu ý Pháp lý",
      subtitle:
        "Sử dụng mục BibTeX dưới đây khi trích dẫn VME-1.0, công thức Zero-Init Residual Gate, lượng tử hóa 16 GB nhận thức vòng lặp hoặc bộ chuẩn vn-sovereignty-eval.",
      copyBtn: "Sao chép BibTeX",
      copiedBtn: "Đã sao chép",
      bibtex:
        "@misc{le2026vme1,\n  author       = {Le, Van},\n  title        = {{VME-1.0}: Retrofitting {Gemma-4-12B} into a Looped Multimodal Transformer for Vietnamese K-12 Education with Loop-Aware 16GB Quantization and {TurboQuant} KV Caching},\n  year         = {2026},\n  publisher    = {Zenodo},\n  doi          = {10.5281/zenodo.24903721},\n  url          = {https://doi.org/10.5281/zenodo.24903721},\n  note         = {ORCID: 0009-0005-3514-106X; Code: https://github.com/vantbhp/VME-1.0}\n}",
      legalNote:
        "Thông báo Cấp phép Kép: Mã nguồn, TurboQuant KV, VME-1.0-STEM-Socratic-VN và vn-sovereignty-eval tuân theo giấy phép Apache-2.0; trọng số mô hình VME-1.0 phát hành theo Gemma Terms of Use. Tuân thủ Nghị định 13/2023/NĐ-CP và nguyên tắc không dữ liệu cá nhân: toàn bộ dữ liệu không chứa PII và 0% PDF từ NXBGDVN hoặc Cánh Diều."
    },
    footer: {
      copyright: "© 2026 Van Le (vantbhp) · ORCID 0009-0005-3514-106X · DOI 10.5281/zenodo.24903721",
      licenseNote: "Mã nguồn & Dữ liệu: Apache-2.0 · Trọng số: Gemma Terms of Use",
      privacyNote: "Cổng nghiên cứu tĩnh · Không cookie · Không dữ liệu cá nhân (Nghị định 13/2023/NĐ-CP)"
    }
  }
};
