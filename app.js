const gfrLabels = {
      normal: "GFR/Ccr 60以上: 標準表示",
      mild: "GFR/Ccr 30-59: 腎機能注意",
      low: "GFR/Ccr 15-29: 減量/代替を優先",
      hd: "GFR/Ccr 15未満/透析: 腎排泄薬は原則慎重"
    };

    const therapyLibrary = {
      ampc: {
        rank: "1st",
        drugs: [{ brand: "サワシリンカプセル250mg", generic: "AMPC / アモキシシリン水和物" }],
        dose: "1回2カプセル、1日3回 内服",
        doseSub: "AMPCとして1回500mg、1日1,500mg。",
        contraindication: "禁忌: 本剤成分で過敏症既往、伝染性単核症。",
        renal: {
          normal: "腎機能: 標準表示。",
          mild: "腎機能: 通常は標準量を検討。高齢者や脱水では腎機能を再確認。",
          low: "腎機能: 血中濃度が持続し得るため、減量または投与間隔延長を検討。",
          hd: "腎機能: 高度腎障害/透析では投与間隔調整を検討。内服単独でよい病態か再評価。"
        },
        patient: "患者説明: 発疹、息苦しさ、顔や唇の腫れ、血便を伴う強い下痢があればすぐ連絡。飲み忘れ時は2回分をまとめない。",
        evidence: "通常成人量はAMPC 250mgを1日3-4回、年齢・症状により適宜増減。",
        avoid: ["penicillin", "mono"]
      },
      ampcPneumonia: {
        rank: "1st",
        drugs: [{ brand: "サワシリンカプセル250mg", generic: "AMPC / アモキシシリン水和物" }],
        dose: "1回2カプセル、1日3回 内服",
        doseSub: "AMPCとして1回500mg、1日1,500mg。軽症で外来管理可能な肺炎として48-72時間で再評価。",
        contraindication: "禁忌: 本剤成分で過敏症既往、伝染性単核症。",
        renal: {
          normal: "腎機能: 標準表示。",
          mild: "腎機能: 通常は標準量を検討。脱水や高齢者では再確認。",
          low: "腎機能: 減量または投与間隔延長を検討。外来内服でよい重症度か再評価。",
          hd: "腎機能: 高度腎障害/透析では用量調整が必要。外来内服単独は慎重。"
        },
        patient: "患者説明: 息苦しさ、SpO2低下、食事や水分が取れない、眠気が強い、発熱悪化、血便を伴う強い下痢、発疹があればすぐ連絡。",
        evidence: "軽症肺炎の内服候補。肺膿瘍・壊死性肺炎・膿胸がなければ嫌気性菌カバーを routine に追加しない設計。",
        avoid: ["penicillin", "mono"]
      },
      augmentinAmox: {
        rank: "1st",
        drugs: [
          { brand: "オーグメンチン配合錠250RS", generic: "CVA/AMPC / クラブラン酸・アモキシシリン" },
          { brand: "サワシリンカプセル250mg", generic: "AMPC / アモキシシリン水和物" }
        ],
        dose: "各1錠/1カプセル、1日3回 内服",
        doseSub: "1回あたりCVA 125mg + AMPC 500mg。",
        contraindication: "禁忌: ペニシリン系過敏症、伝染性単核症、オーグメンチン成分による黄疸または肝機能障害の既往。",
        renal: {
          normal: "腎機能: 標準表示。",
          mild: "腎機能: 通常は標準量を検討。肝障害既往にも注意。",
          low: "腎機能: 減量または投与間隔延長を検討。",
          hd: "腎機能: 高度腎障害/透析では投与間隔調整を検討。"
        },
        patient: "患者説明: 発疹、息苦しさ、顔や唇の腫れ、強い下痢、黄疸、尿が濃い、強い倦怠感があればすぐ連絡。",
        evidence: "オーグメンチン250RSは1錠中CVA 125mg + AMPC 250mg。通常成人は1回1錠を1日3-4回。",
        avoid: ["penicillin", "mono"]
      },
      cex: {
        rank: "1st",
        drugs: [{ brand: "ケフレックスカプセル250mg", generic: "CEX / セファレキシン" }],
        dose: "1回2カプセル、1日3回 内服",
        doseSub: "CEXとして1回500mg、1日1,500mg。疾患・症状で調整。",
        contraindication: "禁忌: 本剤成分で過敏症既往。セフェム系重症過敏症では避ける。",
        renal: {
          normal: "腎機能: 標準表示。",
          mild: "腎機能: 腎機能を確認し、必要時は調整。",
          low: "腎機能: 減量または投与間隔延長を検討。",
          hd: "腎機能: 高度腎障害/透析では投与間隔調整を検討。"
        },
        patient: "患者説明: 発疹、息苦しさ、強い下痢、血便があればすぐ連絡。",
        evidence: "添付文書上は通常250mgを6時間ごと、重症例などで500mgを6時間ごと。院内メモの1,500mg/日表示。",
        avoid: ["cephalosporin"]
      },
      cexMnz: {
        rank: "2nd",
        drugs: [
          { brand: "ケフレックスカプセル250mg", generic: "CEX / セファレキシン" },
          { brand: "フラジール内服錠250mg", generic: "MNZ / メトロニダゾール" }
        ],
        dose: "ケフレックス2カプセル + フラジール2錠、1日3回 内服",
        doseSub: "CEX 500mg 分3 + MNZ 500mg 分3。",
        contraindication: "禁忌/注意: セフェム過敏症、メトロニダゾール過敏症、中枢神経疾患、血液疾患、妊娠初期などは確認。",
        renal: {
          normal: "腎機能: 標準表示。",
          mild: "腎機能: CEXは腎機能に応じ調整を検討。",
          low: "腎機能: CEXの減量/間隔延長を検討。MNZは長期・高用量で神経症状に注意。",
          hd: "腎機能: 透析では投与タイミングを含め薬剤師確認。"
        },
        patient: "患者説明: フラジール内服中は飲酒を避ける。しびれ、ふらつき、強い下痢、発疹があれば連絡。",
        evidence: "嫌気性菌カバーが必要な時の組み合わせ候補。",
        avoid: ["cephalosporin"]
      },
      st: {
        rank: "1st",
        drugs: [{ brand: "バクタ配合錠", generic: "ST合剤 / スルファメトキサゾール・トリメトプリム" }],
        dose: "1回2錠、1日2回 内服",
        doseSub: "一般感染症では1日4錠を2回に分割。",
        contraindication: "禁忌: サルファ剤過敏症、妊婦または妊娠可能性、G6PD欠乏など。",
        renal: {
          normal: "腎機能: 標準量。",
          mild: "腎機能: Ccr 30超は通常量。",
          low: "腎機能: Ccr 15-30では通常の1/2量を目安に調整。",
          hd: "腎機能: Ccr 15未満では投与しないことが望ましい。"
        },
        patient: "患者説明: 発疹、発熱、のどの痛み、出血しやすい、強い倦怠感があればすぐ連絡。妊娠可能性は必ず確認。",
        evidence: "腎障害時はCcr 15-30で1/2量、15未満は投与しないことが望ましい。",
        avoid: ["sulfa", "renalAvoid"],
        avoidGfr: ["hd"]
      },
      doxy: {
        rank: "2nd",
        drugs: [{ brand: "ビブラマイシン錠100mg", generic: "DOX / ドキシサイクリン塩酸塩水和物" }],
        dose: "初日2錠、2日目以降1錠を1日1回 内服",
        doseSub: "初日200mg、以後100mg。疾患・症状で調整。",
        contraindication: "禁忌: テトラサイクリン系過敏症。妊娠後半期、授乳、小児では原則慎重。",
        renal: {
          normal: "腎機能: 標準表示。",
          mild: "腎機能: 腎機能低下時も比較的使いやすい。",
          low: "腎機能: 腎機能低下時も比較的使いやすい。肝障害では慎重。",
          hd: "腎機能: 透析で除去されにくい。肝障害・相互作用を確認。"
        },
        patient: "患者説明: 多めの水で服用し、就寝直前は避ける。鉄剤、亜鉛、制酸薬、Ca/Mg含有薬とは時間を空ける。日光過敏に注意。",
        evidence: "通常成人は初日200mg、2日目以降100mg。食道潰瘍予防の服薬指導を表示。",
        avoid: []
      },
      doxyMnz: {
        rank: "2nd",
        drugs: [
          { brand: "ビブラマイシン錠100mg", generic: "DOX / ドキシサイクリン塩酸塩水和物" },
          { brand: "フラジール内服錠250mg", generic: "MNZ / メトロニダゾール" }
        ],
        dose: "ビブラマイシン初日2錠、以後1錠 分1 + フラジール2錠 分3",
        doseSub: "DOX初日200mg→100mg/日 + MNZ 500mg 1日3回。",
        contraindication: "禁忌/注意: テトラサイクリン系過敏症、メトロニダゾール過敏症、中枢神経疾患、血液疾患、妊娠関連を確認。",
        renal: {
          normal: "腎機能: 標準表示。",
          mild: "腎機能: 比較的使いやすいが、MNZの神経症状に注意。",
          low: "腎機能: 長期・高用量MNZでは神経症状に注意。",
          hd: "腎機能: 透析では投与タイミングを含め薬剤師確認。"
        },
        patient: "患者説明: 多めの水で服用。飲酒を避ける。しびれ、ふらつき、発疹、強い下痢があれば連絡。",
        evidence: "咬傷などで嫌気性菌カバーを加える代替候補。",
        avoid: []
      },
      lvfx: {
        rank: "3rd",
        drugs: [{ brand: "クラビット錠500mg", generic: "LVFX / レボフロキサシン水和物" }],
        dose: "1回500mg、1日1回 内服",
        doseSub: "腎機能低下時は初日500mg後に減量または投与間隔延長。分割投与は避ける。",
        contraindication: "禁忌: 本剤成分またはオフロキサシンで過敏症既往、妊婦または妊娠可能性、小児等。",
        renal: {
          normal: "腎機能: 標準量。",
          mild: "腎機能: Ccr 50未満では初日500mg、2日目以降250mg 1日1回を目安。",
          low: "腎機能: Ccr 20-50は初日500mg後250mg 1日1回、Ccr 20未満は250mg 2日に1回を目安。",
          hd: "腎機能: Ccr 20未満/透析では初日500mg後、250mgを2日に1回など間隔延長を検討。"
        },
        patient: "患者説明: 腱の痛み、しびれ、動悸、強いめまい、低血糖症状があれば早めに連絡。制酸薬・鉄剤・亜鉛は時間を空ける。",
        evidence: "通常成人量は500mg 1日1回。腎機能低下時は投与量・間隔調整。",
        avoid: ["quinolone"]
      },
      lvfxMnz: {
        rank: "3rd",
        drugs: [
          { brand: "クラビット錠500mg", generic: "LVFX / レボフロキサシン水和物" },
          { brand: "フラジール内服錠250mg", generic: "MNZ / メトロニダゾール" }
        ],
        dose: "クラビット1錠 分1 + フラジール2錠 分3",
        doseSub: "LVFX 500mg 1日1回 + MNZ 500mg 1日3回。LVFXは腎機能で調整。",
        contraindication: "禁忌/注意: ニューキノロン禁忌、妊娠可能性、QT延長、腱障害、メトロニダゾール過敏症などを確認。",
        renal: {
          normal: "腎機能: LVFXは標準量。",
          mild: "腎機能: Ccr 50未満ではLVFXを調整。",
          low: "腎機能: LVFXを減量/間隔延長。MNZは神経症状に注意。",
          hd: "腎機能: LVFXは間隔延長。透析では投与タイミングを薬剤師確認。"
        },
        patient: "患者説明: 腱の痛み、しびれ、動悸、ふらつき、飲酒、強い下痢、発疹に注意。",
        evidence: "嫌気性菌カバーが必要な時の3rd候補。",
        avoid: ["quinolone"]
      },
      noOral: {
        rank: "要判断",
        drugs: [{ brand: "内服単独は非推奨", generic: "点滴抗菌薬・画像評価・入院/専門科相談を検討" }],
        dose: "重症度ページを確認",
        doseSub: "低酸素、敗血症疑い、経口摂取困難、膿瘍/壊死/膿胸などでは外来内服候補を優先しない。",
        contraindication: "警告: この条件では1st/2ndの経口薬へ単純移行しない。",
        renal: {
          normal: "腎機能: 点滴薬を含め腎機能別に再設計が必要。",
          mild: "腎機能: 点滴薬を含め腎機能別に再設計が必要。",
          low: "腎機能: 点滴薬を含め腎機能別に再設計が必要。",
          hd: "腎機能: 点滴薬を含め腎機能別に再設計が必要。"
        },
        patient: "患者説明: 息苦しさ、SpO2低下、意識変容、食事・水分摂取困難、ぐったりする場合は救急受診。",
        evidence: "外来内服アプリの対象外。重症度評価と点滴/紹介判断を優先。",
        avoid: []
      }
    };

    const diseases = {
      sinus: {
        title: "中耳炎 / 急性鼻副鼻腔炎",
        therapies: ["ampc", "st", "doxy", "lvfx"],
        checkpoints: [
          "軽症急性鼻副鼻腔炎は抗菌薬なしを検討。",
          "二峰性悪化、10日以上遷延、強い顔面痛/発熱では細菌性を検討。",
          "眼窩内・頭蓋内合併症、乳様突起炎を疑えば紹介。"
        ],
        severity: [
          ["外来内服を検討", "バイタル安定、経口摂取可能、免疫抑制なし、眼窩内・頭蓋内合併症を疑う所見なし。"],
          ["点滴抗菌薬または紹介を検討", "高熱持続、強い全身状態不良、経口摂取困難、免疫不全、治療48-72時間で悪化。"],
          ["救急/専門科へ", "意識障害、項部硬直、眼球運動障害、視力低下、眼瞼腫脹の急速進行、激しい頭痛。"]
        ]
      },
      pharyngitis: {
        title: "咽頭炎 / 扁桃炎",
        therapies: ["ampc", "cex", "lvfx"],
        checkpoints: [
          "溶連菌迅速検査、Centor/McIsaacなどで抗菌薬適応を確認。",
          "咳・鼻汁主体ならウイルス性を考え、抗菌薬なしを検討。",
          "開口障害、含み声、口蓋垂偏位、流涎は膿瘍を疑う。"
        ],
        severity: [
          ["外来内服を検討", "嚥下可能、呼吸苦なし、扁桃周囲膿瘍を疑う所見なし。"],
          ["紹介を検討", "開口障害、含み声、口蓋垂偏位、流涎、頸部腫脹、経口摂取困難。"],
          ["救急へ", "気道狭窄、呼吸困難、敗血症を疑うバイタル異常。"]
        ]
      },
      abscess: {
        title: "扁桃周囲膿瘍 / 咽後膿瘍",
        therapies: ["augmentinAmox", "cexMnz", "lvfxMnz"],
        checkpoints: [
          "穿刺/切開排膿や耳鼻科評価が必要かを先に判断。",
          "気道狭窄、流涎、頸部可動域制限、咽後膿瘍疑いは紹介。",
          "内服は安定例や排膿後の外来管理で検討。"
        ],
        severity: [
          ["外来内服を検討", "排膿済みまたは軽症で、嚥下可能、気道症状なし、再診可能。"],
          ["専門科へ", "開口障害が強い、流涎、頸部腫脹、咽後膿瘍疑い、経口摂取困難。"],
          ["救急へ", "呼吸困難、気道狭窄、敗血症疑い。"]
        ]
      },
      aspiration: {
        title: "軽症 誤嚥性肺炎",
        therapies: ["ampcPneumonia", "augmentinAmox", "doxy", "lvfx"],
        checkpoints: [
          "誤嚥直後の化学性肺臓炎は、48時間以内に改善すれば抗菌薬不要を検討。",
          "肺膿瘍・壊死性肺炎・膿胸がなければ嫌気性菌カバーを routine に追加しない。",
          "SpO2低下、経口摂取困難、意識変容、社会的リスクがあれば外来内服単独にしない。"
        ],
        severity: [
          ["外来内服を検討", "バイタル安定、SpO2低下なし、経口摂取と内服が可能、免疫抑制なし、再診可能。"],
          ["点滴抗菌薬または紹介を検討", "低酸素、呼吸数増加、血圧低下、意識変容、経口摂取困難、脱水、治療48-72時間で悪化。"],
          ["内服単独にしない", "肺膿瘍、壊死性肺炎、膿胸、膿性胸水、著明な歯周病を伴う重症例、繰り返す誤嚥。"],
          ["抗菌薬不要を考える場面", "誤嚥直後の化学性肺臓炎で、発熱・膿性痰・浸潤影の進行がなく48時間以内に改善する場合。"]
        ]
      },
      cystitis: {
        title: "単純性膀胱炎",
        therapies: ["st", "cex", "lvfx"],
        checkpoints: [
          "発熱、悪寒、背部痛、CVA叩打痛があれば腎盂腎炎として評価。",
          "男性、妊娠、尿路異常、カテーテル、免疫不全は単純性として扱わない。",
          "地域耐性率、尿培養の要否、妊娠可能性を確認。"
        ],
        severity: [
          ["外来内服を検討", "発熱・背部痛なし、経口摂取可能、単純性膀胱炎として矛盾しない。"],
          ["腎盂腎炎評価", "発熱、悪寒、背部痛、CVA叩打痛、嘔吐、妊娠、男性、尿路閉塞疑い。"],
          ["救急/紹介", "敗血症疑い、経口摂取困難、閉塞性腎盂腎炎疑い。"]
        ]
      },
      cellulitis: {
        title: "皮膚軟部蜂窩織炎",
        therapies: ["cex", "st", "doxy", "lvfx"],
        checkpoints: [
          "膿瘍があれば切開排膿の要否を確認。",
          "壊死性筋膜炎を疑う激痛、紫斑、水疱、急速進行では救急。",
          "動物咬傷、糖尿病足、海水/淡水曝露は別アルゴリズム。"
        ],
        severity: [
          ["外来内服を検討", "軽症、SIRSなし、壊死性筋膜炎や深部感染を疑わない。"],
          ["点滴/紹介", "発熱、頻脈、低血圧、急速進行、免疫不全、外来治療失敗。"],
          ["救急へ", "強い疼痛、皮膚壊死、水疱、紫斑、握雪感、意識障害。"]
        ]
      },
      bite: {
        title: "動物咬傷 / ヒト咬傷",
        therapies: ["augmentinAmox", "doxyMnz", "st", "lvfxMnz"],
        checkpoints: [
          "創洗浄、異物・腱/関節/骨損傷、破傷風、狂犬病リスクを確認。",
          "手、顔、関節近傍、深部損傷、免疫不全では低い閾値で紹介。",
          "ヒト咬傷はEikenellaを意識。単純な第1世代セフェム単独は避ける。"
        ],
        severity: [
          ["外来内服を検討", "十分な洗浄後、深部損傷なし、バイタル安定、再診可能。"],
          ["紹介を検討", "手・顔・関節近傍、深い刺創、腱/骨/関節損傷、免疫不全。"],
          ["救急へ", "急速進行、敗血症疑い、壊死性軟部組織感染疑い。"]
        ]
      }
    };

    let diseaseKey = "aspiration";
    let gfr = "normal";

    function selectedBlocks() {
      return [...document.querySelectorAll(".checks input:checked")].map(input => input.value);
    }

    function isTherapyAllowed(therapy, blocks) {
      if (blocks.includes("severe")) return therapy === therapyLibrary.noOral;
      if (therapy.avoid?.some(tag => blocks.includes(tag))) return false;
      if (therapy.avoidGfr?.includes(gfr)) return false;
      if (blocks.includes("renalAvoid") && ["ampc", "ampcPneumonia", "augmentinAmox", "cex", "cexMnz", "st", "lvfx", "lvfxMnz"].some(key => therapyLibrary[key] === therapy)) return false;
      return true;
    }

    function chooseTherapy() {
      const blocks = selectedBlocks();
      if (blocks.includes("severe")) return therapyLibrary.noOral;
      const disease = diseases[diseaseKey];
      const key = disease.therapies.find(therapyKey => isTherapyAllowed(therapyLibrary[therapyKey], blocks));
      return key ? therapyLibrary[key] : therapyLibrary.noOral;
    }

    function renderDiseaseSelect() {
      const select = document.getElementById("disease");
      select.innerHTML = Object.entries(diseases).map(([key, disease]) => (
        `<option value="${key}"${key === diseaseKey ? " selected" : ""}>${disease.title}</option>`
      )).join("");
    }

    function renderDrugList(therapy) {
      document.getElementById("drugList").innerHTML = therapy.drugs.map(drug => `
        <div class="drug-main">
          <div class="brand-name">${drug.brand}</div>
          <div class="generic">${drug.generic}</div>
        </div>
      `).join("");
    }

    function renderAlternatives(chosen) {
      const blocks = selectedBlocks();
      const entries = diseases[diseaseKey].therapies
        .map(key => therapyLibrary[key])
        .filter(therapy => therapy !== chosen);

      document.getElementById("alternatives").innerHTML = entries.map(therapy => {
        const allowed = isTherapyAllowed(therapy, blocks);
        const firstDrug = therapy.drugs[0];
        const extra = therapy.drugs.length > 1 ? ` ほか${therapy.drugs.length - 1}剤` : "";
        return `
          <div class="compact-drug">
            <span class="rank">${therapy.rank}</span>
            <div>
              <h3>${firstDrug.brand}${extra}</h3>
              <p>${therapy.drugs.map(drug => drug.generic).join(" + ")}</p>
              <div class="mini-dose">${therapy.dose}</div>
              ${allowed ? "" : "<p>現在のチェック条件では避ける候補</p>"}
            </div>
          </div>
        `;
      }).join("");
    }

    function renderList(id, items) {
      document.getElementById(id).innerHTML = items.map(item => `<li>${item}</li>`).join("");
    }

    function renderSeverity() {
      const disease = diseases[diseaseKey];
      document.getElementById("severityTitle").textContent = `重症度: ${disease.title}`;
      document.getElementById("severityList").innerHTML = disease.severity.map(item => `
        <div class="severity-item">
          <strong>${item[0]}</strong>
          ${item[1]}
        </div>
      `).join("");
    }

    function render() {
      const disease = diseases[diseaseKey];
      const therapy = chooseTherapy();

      document.getElementById("diseaseTitle").textContent = disease.title;
      document.getElementById("gfrLabel").textContent = gfrLabels[gfr];
      document.getElementById("mainRank").textContent = therapy.rank;
      document.getElementById("mainStatus").textContent = therapy.rank === "要判断" ? "内服再考" : therapy.rank === "1st" ? "推奨候補" : "条件により繰り上げ";
      document.getElementById("mainStatus").className = therapy.rank === "1st" ? "status" : "status blocked";

      renderDrugList(therapy);
      document.getElementById("doseText").textContent = therapy.dose;
      document.getElementById("doseSub").textContent = therapy.doseSub;
      document.getElementById("contraText").textContent = therapy.contraindication;
      document.getElementById("renalText").textContent = therapy.renal[gfr];
      document.getElementById("patientText").textContent = therapy.patient;
      document.getElementById("evidenceText").textContent = therapy.evidence;

      renderAlternatives(therapy);
      renderList("checkpoints", disease.checkpoints);
      renderSeverity();
    }

    renderDiseaseSelect();
    render();

    document.getElementById("disease").addEventListener("change", event => {
      diseaseKey = event.target.value;
      render();
    });

    document.querySelectorAll("#gfrButtons button").forEach(button => {
      button.addEventListener("click", () => {
        document.querySelectorAll("#gfrButtons button").forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        gfr = button.dataset.gfr;
        render();
      });
    });

    document.querySelectorAll(".checks input").forEach(input => {
      input.addEventListener("change", render);
    });

    const dialog = document.getElementById("severityDialog");
    document.getElementById("severityOpen").addEventListener("click", () => dialog.showModal());
    document.getElementById("severityClose").addEventListener("click", () => dialog.close());

    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js").catch(() => {});
      });
    }
