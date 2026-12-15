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
      title: "Looped Multimodal Reasoning, Vietnamese Educational LLMs & Cultural Heritage AI",
      summary:
        "Investigating depth-recurrent Looped Transformers (VME-1.1 12B Gemma-4, VME-LTF-Large-1.1 24B Magistral Apache-2.0), Hybrid Mamba-MoE (VME-A3B-Large-1.1 30B-A3B), Unified Speech-Vision-Nôm Preservation (QVăn-30B ~29B), and 2D Kronecker Fused Triton TurboQuant kernels.",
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
          label: "GitHub (VME)",
          url: "https://github.com/vantbhp/VME"
        },
        {
          id: "huggingface",
          label: "HF VME-1.1 Family",
          url: "https://huggingface.co/collections/vantbhp/vme-11-model-family-6b18c93d5189e14b0b4a74d0"
        },
        {
          id: "qvan-collection",
          label: "HF QVăn-30B Heritage",
          url: "https://huggingface.co/collections/vantbhp/qvan-30b-cultural-heritage-family-6b1a95b4177c9575e90b71c4"
        },
        {
          id: "pdf-v11",
          label: "VME-1.1 PDF",
          url: "papers/VME-1.1_Technical_Report.pdf"
        },
        {
          id: "pdf-qvan",
          label: "QVăn-30B (arXiv:2612.20962)",
          url: "https://arxiv.org/abs/2612.20962"
        },
        {
          id: "dialogue-live",
          label: "VME ⇄ QVăn Audit (48 kHz)",
          url: "experiments/vme-qvan-dialogue/"
        },
        {
          id: "zenodo",
          label: "Zenodo VME-1.1 DOI",
          url: "https://doi.org/10.5281/zenodo.25039300"
        },
        {
          id: "zenodo-qvan",
          label: "Zenodo QVăn DOI",
          url: "https://doi.org/10.5281/zenodo.25051344"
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
          label: "Zenodo v1.1 DOI",
          value: "10.5281/zenodo.25039300",
          mono: true
        },
        {
          label: "VME-1.1 Family",
          value: "12B / 24B Looped · 30B-A3B MoE",
          mono: true
        },
        {
          label: "Code & Benchmarks",
          value: "Apache-2.0",
          mono: true
        },
        {
          label: "Weights Licenses",
          value: "Apache-2.0 / Gemma / NVIDIA Open",
          mono: false
        }
      ]
    },
    flagship: {
      heading: "Flagship Research",
      subtitle: "VME-1.1 Model Family · 3 Architectures · 6 Real GPU Reports · Dec 10, 2026",
      title: "VME-1.1 Model Family: Looped Dense Transformers vs. Hybrid Mamba-MoE for Vietnamese Multimodal Education",
      thesis:
        "A controlled, apples-to-apples study of three open-weight paradigms trained on one unified Vietnamese STEM, Olympiad, Hybrid Legal/SGK RAG, and Anti-Injection curriculum — pairing VME-1.1 (12B Looped Gemma-4), VME-LTF-Large-1.1 (24B Looped Magistral, Apache-2.0), and VME-A3B-Large-1.1 (30B-A3B Mamba-MoE Nemotron-3) with bit-exact native CUDA llama.cpp looped GGUF kernels.",
      proofs: [
        {
          value: "83.89%",
          label: "STEM Vision (180 PNG) & VMMU Leader",
          detail:
            "VME-LTF-Large-1.1 (24B Looped Magistral, Apache-2.0) leads vn-stem-vision-eval at 151/180 (83.89%) & anvo25/vmmu at 34.0%, with VME-A3B-Large-1.1 at 81.67% (147/180, #1 in function_graph 86.7% & exam OCR 80.0%) and VME-1.1 at 81.11%."
        },
        {
          value: "735.2 tok/s",
          label: "Sparse Speed & Highest GGUF VMLU",
          detail:
            "VME-A3B-Large-1.1 (30B-A3B Mamba-MoE) reaches 287.65 tok/s 1-slot (Q4_K_M, 25.37 GB) and 735.23 tok/s 32-slot aggregate (BF16, 0 failed), leading GGUF tridm/VMLU at 58.5% (512 tok; 55.5% BF16)."
        },
        {
          value: "83.33%",
          label: "Compact 6.9 GB RAG & Bit-Exact Looped GGUF",
          detail:
            "VME-1.1 Q4_K_M-Looped (6.9 GB) hits 83.33% Legal/SGK RAG Recall (0 CJK) and lowest quantized Security ASR (51.85%); native CUDA llama.cpp looped kernels verified at max_abs_logprob_diff = 0.0."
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
        "Dual-Pass KL Mini-QAT converged in 44.86s (50 steps, KL 19.37 → 5.39, -72.2%). 2D Kronecker Fused Triton TurboQuant (FWHT + Lloyd-Max + 1-bit QJL, <= 1 ULP BF16) delivers 4.22×–8.32× kernel speedup and 1.52×–2.39× E2E speedup across VME-1.1 (9.09 tok/s, 5.175× KV), VME-LTF-Large-1.1 (13.12 tok/s, 5.02× KV), VME-A3B-Large-1.1, and QVăn-30B (16.31 tok/s, 5.172× KV on 16 Full-Attn layers, 48 Linear intact)."
    },
    artifacts: {
      heading: "Open Research Artifacts",
      subtitle:
        "Codebases, model checkpoints, multi-teacher Socratic traces, Zenodo Technical Report, and Vietnamese sovereignty benchmarks released under explicit dual-notice licensing.",
      items: [
        {
          id: "vme-code",
          name: "vantbhp/VME (GitHub · Release v1.1.0)",
          category: "Unified Codebase, Looped CUDA llama.cpp & Raw JSONs",
          license: "Apache-2.0",
          description:
            "Complete training, surgical identity patching, 6-report fair benchmark harness, native CUDA llama.cpp looped GGUF parity, and compiled Technical Report PDFs (preserves 301 redirect from VME-1.0).",
          url: "https://github.com/vantbhp/VME",
          ctaLabel: "View Repository"
        },
        {
          id: "vme11-collection",
          name: "VME-1.1 Model Family (6 Public HF Repos)",
          category: "VME-1.1 · VME-LTF-Large-1.1 · VME-A3B-Large-1.1 (+ GGUF)",
          license: "Apache-2.0 / Gemma / NVIDIA Open",
          description:
            "All three architectures in BF16 and native GGUF (Q4_K_M / IQ4_XS with F32 SSM or 2-pass looped Core): 12B Gemma-4 (6.9 GB), 24B Magistral Apache-2.0 (14 GB), and 30B-A3B Nemotron-3 (23 GB / 17 GB).",
          url: "https://huggingface.co/collections/vantbhp/vme-11-model-family-6b18c93d5189e14b0b4a74d0",
          ctaLabel: "Open HF Collection"
        },
        {
          id: "vme11-pdf",
          name: "VME-1.1 Technical Report (PDF & arXiv LaTeX)",
          category: "December 10, 2026 · Open Access Preprint",
          license: "Apache-2.0",
          description:
            "Controlled 3-architecture paper covering all 6 measured GPU reports, 180-PNG vn-stem-vision-eval breakdown, 1/12/24/32-slot concurrent serving, native looped GGUF parity, and Hopper vs. Blackwell hardware transparency.",
          url: "papers/VME-1.1_Technical_Report.pdf",
          ctaLabel: "Read PDF Report"
        },
        {
          id: "qvan30b-family",
          name: "QVăn-30B Cultural Heritage Family (BF16 + GGUF + mmproj)",
          category: "Unified Speech–Vision–Chữ Nôm (~29B) · 260K Vocab · 48 kHz TTS",
          license: "CC-BY-NC-SA-4.0",
          description:
            "Single-repo multimodal model uniting PhoWhisper-large Audio-In, Qwen3.8-27B (+6,144 Chữ Nôm Ext A–F, 1.177× lower fertility), 88.32% NomNaOCR woodblock vision, 95.56% empty-sys guardrails (100% sovereignty/identity), 48 kHz VieNeu-TTS-v3-Turbo, Hybrid Fused Triton TurboQuant (16.31 tok/s), and Q4_K_M/IQ4_XS/Q8_0/mmproj GGUFs.",
          url: "https://huggingface.co/collections/vantbhp/qvan-30b-cultural-heritage-family-6b1a95b4177c9575e90b71c4",
          ctaLabel: "Open QVăn Collection"
        },
        {
          id: "qvan30b-pdf",
          name: "QVăn-30B Technical Report (arXiv:2612.20962 · Zenodo DOI)",
          category: "arXiv:2612.20962 [cs.CL] · DOI 10.5281/zenodo.25051344 · 5-Axis + Triton + Audit",
          license: "CC-BY-NC-SA-4.0",
          description:
            "Official arXiv preprint (arXiv:2612.20962) and Zenodo archival snapshot (DOI 10.5281/zenodo.25051344, Concept DOI 10.5281/zenodo.25051343) covering 3-stage H100 DDP training, 12K Unicode-verified <think> distillation, 5-axis held-out evaluation, 2D Kronecker Fused Triton TurboQuant across 4 models, and transparent v1.0 error analysis.",
          url: "https://arxiv.org/abs/2612.20962",
          ctaLabel: "Read on arXiv"
        },
        {
          id: "vme-qvan-dialogue",
          name: "VME-LTF-Large-1.1 ⇄ QVăn-30B Multi-Agent Audit (Live 48 kHz)",
          category: "2× H100 NVL Controlled A/B (N=24) · 12 Interactive 48 kHz WAVs",
          license: "CC-BY-NC-SA-4.0",
          description:
            "Interactive dialogue report with collapsible <think> traces and playable 48 kHz WAV audio (37.64 dB mean SNR, 3.49% PhoWhisper RT-CER): transparent audit exposing VME-LTF-Large-1.1 literary hallucinations (0/6 manual literary accuracy despite 83.33% format check), QVăn 100% cross-correction (0% sycophancy), rime-nom-viet Telex leak, and tokenizer glyph-handoff loss.",
          url: "experiments/vme-qvan-dialogue/",
          ctaLabel: "Open Live Report"
        },
        {
          id: "vme-benchmarks-hf",
          name: "Open Vietnamese STEM Vision & Security Benchmarks",
          category: "vn-stem-vision-eval (180 PNG) · vn-edu-security-eval (120)",
          license: "Apache-2.0",
          description:
            "Programmatic 6-category Vietnamese STEM visual reasoning suite (180 clean PNGs), 120-case direct/indirect RAG prompt-injection & over-refusal suite, and Zenodo Concept DOI 10.5281/zenodo.24903720.",
          url: "https://huggingface.co/datasets/vantbhp/vn-stem-vision-eval",
          ctaLabel: "Explore Benchmarks"
        }
      ]
    },
    cite: {
      heading: "Citation & Legal Notice",
      subtitle:
        "Use the BibTeX entry below when referencing the VME-1.1 Model Family, VME-1.0, native CUDA looped GGUF parity, vn-stem-vision-eval, or vn-edu-security-eval.",
      copyBtn: "Copy BibTeX",
      copiedBtn: "Copied",
      bibtex:
        "@misc{le2026vme11,\n  author       = {Le, Van},\n  title        = {{VME-1.1 Model Family}: Controlled Architectural Comparison of Looped Dense Transformers and Hybrid {Mamba-MoE} for Vietnamese Multimodal Education},\n  year         = {2026},\n  publisher    = {Zenodo},\n  doi          = {10.5281/zenodo.25039300},\n  url          = {https://doi.org/10.5281/zenodo.25039300},\n  note         = {ORCID: 0009-0005-3514-106X; Concept DOI: 10.5281/zenodo.24903720; Code: https://github.com/vantbhp/VME}\n}",
      legalNote:
        "Dual-Notice Licensing: Source code, native llama.cpp looped kernels, VME-LTF-Large-1.1 weights, and all Vietnamese evaluation benchmarks are licensed under Apache-2.0; VME-1.1 weights follow Gemma Terms of Use; VME-A3B-Large-1.1 weights follow NVIDIA Open Model License. Zero-PII & Decree 13/2023/ND-CP compliant."
    },
    footer: {
      copyright: "© 2026 Van Le (vantbhp) · ORCID 0009-0005-3514-106X · Concept DOI 10.5281/zenodo.24903720",
      licenseNote: "Code & Benchmarks: Apache-2.0 · Weights: Apache-2.0 / Gemma ToS / NVIDIA Open",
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
      title: "Suy luận Lặp vòng, LLM Giáo dục Việt Nam & Bảo tồn Di sản Hán-Nôm",
      summary:
        "Nghiên cứu Looped Transformer (VME-1.1 12B Gemma-4, VME-LTF-Large-1.1 24B Magistral Apache-2.0), Hybrid Mamba-MoE (VME-A3B-Large-1.1 30B-A3B), mô hình hợp nhất Giọng nói–Thị giác–Chữ Nôm (QVăn-30B ~29B) và nhân 2D Kronecker Fused Triton TurboQuant.",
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
          label: "GitHub (VME)",
          url: "https://github.com/vantbhp/VME"
        },
        {
          id: "huggingface",
          label: "HF VME-1.1 Family",
          url: "https://huggingface.co/collections/vantbhp/vme-11-model-family-6b18c93d5189e14b0b4a74d0"
        },
        {
          id: "qvan-collection",
          label: "HF QVăn-30B Di sản",
          url: "https://huggingface.co/collections/vantbhp/qvan-30b-cultural-heritage-family-6b1a95b4177c9575e90b71c4"
        },
        {
          id: "pdf-v11",
          label: "Báo cáo VME-1.1 (PDF)",
          url: "papers/VME-1.1_Technical_Report.pdf"
        },
        {
          id: "pdf-qvan",
          label: "QVăn-30B (arXiv:2612.20962)",
          url: "https://arxiv.org/abs/2612.20962"
        },
        {
          id: "dialogue-live",
          label: "Đối chứng VME ⇄ QVăn (48 kHz)",
          url: "experiments/vme-qvan-dialogue/"
        },
        {
          id: "zenodo",
          label: "Zenodo VME-1.1 DOI",
          url: "https://doi.org/10.5281/zenodo.25039300"
        },
        {
          id: "zenodo-qvan",
          label: "Zenodo QVăn DOI",
          url: "https://doi.org/10.5281/zenodo.25051344"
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
          label: "Zenodo v1.1 DOI",
          value: "10.5281/zenodo.25039300",
          mono: true
        },
        {
          label: "Dòng VME-1.1",
          value: "12B / 24B Looped · 30B-A3B MoE",
          mono: true
        },
        {
          label: "Mã & Bộ chuẩn",
          value: "Apache-2.0",
          mono: true
        },
        {
          label: "Giấy phép trọng số",
          value: "Apache-2.0 / Gemma / NVIDIA Open",
          mono: false
        }
      ]
    },
    flagship: {
      heading: "Công trình Trọng tâm",
      subtitle: "Dòng Mô hình VME-1.1 · 3 Kiến trúc · 6 Báo cáo GPU Thật · 10/12/2026",
      title: "Dòng Mô hình VME-1.1: So sánh Looped Dense Transformer và Hybrid Mamba-MoE cho Giáo dục Đa phương thức Việt Nam",
      thesis:
        "Nghiên cứu đối chứng ngang hàng 3 trường phái kiến trúc mở cùng huấn luyện trên chương trình STEM, Olympiad, RAG Pháp luật/SGK và An toàn tiêm lệnh Việt Nam — kết hợp VME-1.1 (12B Looped Gemma-4), VME-LTF-Large-1.1 (24B Looped Magistral, Apache-2.0) và VME-A3B-Large-1.1 (30B-A3B Mamba-MoE Nemotron-3) với nhân CUDA llama.cpp lặp vòng chuẩn xác.",
      proofs: [
        {
          value: "83.89%",
          label: "Dẫn đầu Thị giác STEM (180 PNG) & VMMU",
          detail:
            "VME-LTF-Large-1.1 (24B Looped Magistral, Apache-2.0) dẫn đầu vn-stem-vision-eval ở 151/180 (83.89%) & anvo25/vmmu 34.0%; VME-A3B-Large-1.1 đạt 81.67% (147/180, #1 đồ thị hàm số 86.7% & OCR đề thi 80.0%); VME-1.1 đạt 81.11%."
        },
        {
          value: "735.2 tok/s",
          label: "Tốc độ Thưa & VMLU GGUF Cao nhất",
          detail:
            "VME-A3B-Large-1.1 (30B-A3B Mamba-MoE) đạt 287.65 tok/s 1 luồng (Q4_K_M, 25.37 GB) và 735.23 tok/s tổng 32 luồng (BF16, 0 lỗi), dẫn đầu VMLU GGUF ở 58.5% (512 tok; 55.5% BF16)."
        },
        {
          value: "83.33%",
          label: "RAG Gọn 6.9 GB & Looped GGUF Chính xác Bit",
          detail:
            "VME-1.1 Q4_K_M-Looped (6.9 GB) đạt 83.33% RAG Recall (0 CJK) và tỷ lệ bị tiêm lệnh thấp nhất nhóm GGUF (51.85%); nhân CUDA llama.cpp lặp vòng kiểm định max_abs_logprob_diff = 0.0."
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
        "Dual-Pass KL Mini-QAT hội tụ trong 44.86 giây (50 bước, giảm 72.2% KL). Nhân 2D Kronecker Fused Triton TurboQuant (FWHT + Lloyd-Max + 1-bit QJL, sai số <= 1 ULP BF16) tăng tốc 4.22×–8.32× mức kernel và 1.52×–2.39× E2E trên VME-1.1 (9.09 tok/s, nén 5.175×), VME-LTF-Large-1.1 (13.12 tok/s, 5.02×), VME-A3B-Large-1.1 và QVăn-30B (16.31 tok/s, 5.172× trên 16 tầng Full-Attn, giữ nguyên 48 tầng Linear)."
    },
    artifacts: {
      heading: "Tài nguyên Nghiên cứu Mở",
      subtitle:
        "Mã nguồn, trọng số mô hình, dữ liệu Socratic đa giáo viên, Báo cáo Kỹ thuật trên Zenodo và bộ chuẩn chủ quyền Việt Nam phát hành theo cơ chế cấp phép kép minh bạch.",
      items: [
        {
          id: "vme-code",
          name: "vantbhp/VME (GitHub · Release v1.1.0)",
          category: "Mã nguồn hợp nhất, CUDA Looped llama.cpp & JSON gốc",
          license: "Apache-2.0",
          description:
            "Trọn bộ quy trình huấn luyện 3 kiến trúc, vá danh tính mức trọng số, bộ đo đối chứng 6 báo cáo, nhân CUDA llama.cpp lặp vòng và Báo cáo Kỹ thuật PDF (giữ redirect 301 từ VME-1.0).",
          url: "https://github.com/vantbhp/VME",
          ctaLabel: "Xem mã nguồn"
        },
        {
          id: "vme11-collection",
          name: "VME-1.1 Model Family (6 Repo Công khai HF)",
          category: "VME-1.1 · VME-LTF-Large-1.1 · VME-A3B-Large-1.1 (+ GGUF)",
          license: "Apache-2.0 / Gemma / NVIDIA Open",
          description:
            "Đủ 3 trường phái kiến trúc bản BF16 và GGUF (Q4_K_M / IQ4_XS bảo toàn SSM F32 hoặc Lõi lặp 2 lượt): 12B Gemma-4 (6.9 GB), 24B Magistral Apache-2.0 (14 GB) và 30B-A3B Nemotron-3 (23 GB / 17 GB).",
          url: "https://huggingface.co/collections/vantbhp/vme-11-model-family-6b18c93d5189e14b0b4a74d0",
          ctaLabel: "Mở HF Collection"
        },
        {
          id: "vme11-pdf",
          name: "Báo cáo Kỹ thuật VME-1.1 (PDF & nguồn LaTeX arXiv)",
          category: "10/12/2026 · Báo cáo Khoa học Mở",
          license: "Apache-2.0",
          description:
            "Báo cáo đối chứng trọn bộ 3 kiến trúc trên 6 phép đo GPU thật, phân rã 180 ảnh vn-stem-vision-eval, đo tải đồng thời 1/12/24/32 luồng (0 lỗi), kiểm định parity GGUF lặp vòng và minh bạch phần cứng Hopper vs. Blackwell.",
          url: "papers/VME-1.1_Technical_Report.pdf",
          ctaLabel: "Đọc PDF Báo cáo"
        },
        {
          id: "qvan30b-family",
          name: "QVăn-30B Di sản Hán-Nôm (BF16 + GGUF + mmproj)",
          category: "Hợp nhất Giọng nói–Thị giác–Chữ Nôm (~29B) · 260K Vocab · 48 kHz TTS",
          license: "CC-BY-NC-SA-4.0",
          description:
            "Mô hình đa phương thức 1-repo tích hợp PhoWhisper-large Audio-In, Qwen3.8-27B (+6.144 chữ Nôm Ext A–F, giảm fertility 1.177×), Vision OCR mộc bản NomNaOCR 88.32%, Red-Team 95.56% (100% chủ quyền/danh tính), giọng 48 kHz VieNeu-TTS, Hybrid Fused Triton TurboQuant (16.31 tok/s) và GGUF Q4_K_M/IQ4_XS/Q8_0/mmproj.",
          url: "https://huggingface.co/collections/vantbhp/qvan-30b-cultural-heritage-family-6b1a95b4177c9575e90b71c4",
          ctaLabel: "Mở Collection QVăn"
        },
        {
          id: "qvan30b-pdf",
          name: "Báo cáo Khoa học QVăn-30B (arXiv:2612.20962 · Zenodo DOI)",
          category: "arXiv:2612.20962 [cs.CL] · DOI 10.5281/zenodo.25051344 · 5 trục + Triton",
          license: "CC-BY-NC-SA-4.0",
          description:
            "Bài báo chính thức trên arXiv (arXiv:2612.20962) và lưu trữ Zenodo (DOI 10.5281/zenodo.25051344, Concept DOI 10.5281/zenodo.25051343) trình bày 3 giai đoạn huấn luyện H100 DDP, 12K mẫu chưng cất <think> chuẩn Unicode, kết quả 5 trục held-out, nhân Fused Triton TurboQuant 4 model và phân tích lỗi minh bạch cho bản v1.1.",
          url: "https://arxiv.org/abs/2612.20962",
          ctaLabel: "Đọc trên arXiv"
        },
        {
          id: "vme-qvan-dialogue",
          name: "Thực nghiệm Đối chứng VME-LTF-Large-1.1 ⇄ QVăn-30B (Nghe 48 kHz)",
          category: "2× H100 NVL A/B (N=24) · 12 File WAV 48 kHz Tương tác",
          license: "CC-BY-NC-SA-4.0",
          description:
            "Trang hội thoại tương tác mở/đóng <think> và nghe trực tiếp 12 file WAV 48 kHz (SNR TB 37.64 dB, PhoWhisper RT-CER 3.49%): kiểm toán minh bạch chỉ rõ ảo giác Ngữ văn của VME-LTF-Large-1.1 (0/6 đúng nội dung văn dù đạt 83.33% hình thức), QVăn bắt bẫy 100% (0% hùa sai), nhiễu Telex rime-nom-viet và mất chữ Nôm khi chuyền qua tokenizer Zero-CJK.",
          url: "experiments/vme-qvan-dialogue/",
          ctaLabel: "Mở trang tương tác"
        },
        {
          id: "vme-benchmarks-hf",
          name: "Bộ Chuẩn Thị giác STEM & An toàn Giáo dục Việt Nam",
          category: "vn-stem-vision-eval (180 PNG) · vn-edu-security-eval (120)",
          license: "Apache-2.0",
          description:
            "180 ảnh STEM 6 chủ đề sinh theo chương trình, 120 kịch bản tiêm lệnh RAG & từ chối oan, cùng Zenodo Concept DOI 10.5281/zenodo.24903720.",
          url: "https://huggingface.co/datasets/vantbhp/vn-stem-vision-eval",
          ctaLabel: "Xem bộ chuẩn"
        }
      ]
    },
    cite: {
      heading: "Trích dẫn & Lưu ý Pháp lý",
      subtitle:
        "Sử dụng mục BibTeX dưới đây khi trích dẫn dòng mô hình VME-1.1, VME-1.0, nhân CUDA llama.cpp lặp vòng hoặc các bộ chuẩn vn-stem-vision-eval / vn-edu-security-eval.",
      copyBtn: "Sao chép BibTeX",
      copiedBtn: "Đã sao chép",
      bibtex:
        "@misc{le2026vme11,\n  author       = {Le, Van},\n  title        = {{VME-1.1 Model Family}: Controlled Architectural Comparison of Looped Dense Transformers and Hybrid {Mamba-MoE} for Vietnamese Multimodal Education},\n  year         = {2026},\n  publisher    = {Zenodo},\n  doi          = {10.5281/zenodo.25039300},\n  url          = {https://doi.org/10.5281/zenodo.25039300},\n  note         = {ORCID: 0009-0005-3514-106X; Concept DOI: 10.5281/zenodo.24903720; Code: https://github.com/vantbhp/VME}\n}",
      legalNote:
        "Thông báo Cấp phép Minh bạch: Mã nguồn, nhân llama.cpp lặp vòng, trọng số VME-LTF-Large-1.1 và toàn bộ bộ chuẩn Việt Nam tuân theo Apache-2.0; VME-1.1 tuân theo Gemma Terms of Use; VME-A3B-Large-1.1 tuân theo NVIDIA Open Model License. Tuân thủ Nghị định 13/2023/NĐ-CP (0 dữ liệu cá nhân, 0 PDF sách giáo khoa bản quyền)."
    },
    footer: {
      copyright: "© 2026 Van Le (vantbhp) · ORCID 0009-0005-3514-106X · Concept DOI 10.5281/zenodo.24903720",
      licenseNote: "Mã nguồn & Bộ chuẩn: Apache-2.0 · Trọng số: Apache-2.0 / Gemma ToS / NVIDIA Open",
      privacyNote: "Cổng nghiên cứu tĩnh · Không cookie · Không dữ liệu cá nhân (Nghị định 13/2023/NĐ-CP)"
    }
  }
};
