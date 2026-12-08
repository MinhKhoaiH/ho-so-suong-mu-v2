// Auto-generated from ho_so_suong_mu_v1_4.html via scripts/extract-v14-data.mjs
import type { CaseDefinition } from '../engine/types';

export const RAW_CASES: CaseDefinition[] = [
  {
    "id": "case01",
    "code": "Vụ Án #01",
    "date": "14/11/1889",
    "title": "Tiếng Chuông Đồng Hồ Ở Phố Sương Mù",
    "difficultyLabel": "★★☆☆☆ Cơ bản",
    "teaser": "Thợ đồng hồ Arthur Vance tử vong trong thư phòng khóa trái. Đồng hồ dừng ở 22:45, nhưng tiếng ho vẫn vang lên từ căn phòng có người đã chết.",
    "brief": "<strong>23:00 đêm 14/11/1889.</strong> Ông <strong>Arthur Vance</strong> — thợ đồng hồ kiêm nhà sưu tầm cổ vật — tử vong trong thư phòng khóa trái từ bên trong. Hãy tìm ra <strong>Hung thủ</strong>, <strong>Cơ chế tạo ngoại phạm</strong> và <strong>Động cơ</strong> trước khi hết 20 lượt.",
    "startLog": "23:05 — Sương đêm phủ kín tư dinh Vance. Hãy khám hiện trường và đối chất nghi phạm để phá án trong 20 lượt.",
    "maxTime": 20,
    "maxSanity": 100,
    "defaultLocation": "study",
    "sanityFailTip": "Hãy tìm Găng tay lụa cách ly ở Xưởng đồng hồ trước khi chạm trực tiếp vào dị vật, hoặc đọc sổ ghi chép ở Tầng hầm.",
    "locations": {
      "study": {
        "id": "study",
        "name": "Thư phòng Tầng 2",
        "subtitle": "Hiện trường phòng kín",
        "desc": "Căn phòng nồng mùi trà bạc hà xen lẫn hơi lạnh bất thường quanh bàn làm việc. Thi thể ông Arthur Vance gục trên ghế bành, chiếc đồng hồ bỏ túi vỡ mặt kính nằm cạnh một mặt dây chuyền đồng khắc hình \"Con Mắt Không Mi\". Cửa chính từng cài then sắt từ bên trong.",
        "spots": [
          {
            "id": "c1_study_desk",
            "label": "Khám bàn làm việc, tách trà & đồng hồ vỡ",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Dưới đáy tách trà bạc hà còn sót cặn trắng mịn không mùi. Đồng hồ bỏ túi vỡ mặt kính và kim dừng cứng ở 22:45. Tuy nhiên, khi kiểm tra cổ tay nạn nhân, thân nhiệt đã hạ và cơ bắt đầu cứng lại — dấu hiệu Vance đã tử vong từ khoảng 22:15 (sớm hơn 30 phút so với đồng hồ)!",
            "unlockClues": [
              "c1_tea_poison",
              "c1_watch_2245"
            ],
            "unlockItems": [
              "c1_watch"
            ]
          },
          {
            "id": "c1_study_relic_look",
            "label": "Quan sát mặt dây chuyền \"Con Mắt Không Mi\" từ xa",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Vành đồng của mặt dây chuyền có vết nứt đôi và phủ lớp sương muối lạnh buốt giữa căn phòng có lò sưởi. Dây cót siêu nhiên bên trong dường như vừa bị vặn căng hết cỡ. Nên có vật cách ly trước khi chạm vào.",
            "unlockClues": [
              "c1_frost_relic"
            ],
            "unlockItems": []
          },
          {
            "id": "c1_study_relic_touch",
            "label": "Chạm tay vào mặt dây chuyền để cảm nhận dư âm linh tính",
            "costTime": 1,
            "costSanity": 25,
            "reducedSanityWithItem": {
              "itemId": "c1_gloves",
              "newCost": 5
            },
            "resultTextWithItem": "Nhờ đeo Găng tay lụa cách ly, bạn chỉ choáng nhẹ (-5 Lý trí). Dư âm tâm linh vang lên rõ mồn một: tiếng ho khan và tiếng lật trang sách lặp lại đều đặn suốt đúng 30 phút sau khi cót được vặn! Đây là \"Dị vật Hồi Âm\" dùng giả giọng người sống!",
            "resultTextNoItem": "Vừa chạm tay trần, hàn khí xuyên thẳng vào thái dương khiến bạn choáng váng nặng (-25 Lý trí)! Trong cơn ù tai, bạn nghe rõ âm thanh vang vọng lặp lại tiếng ho khan và tiếng lật sách kéo dài đúng 30 phút. Đây là \"Dị vật Hồi Âm\"!",
            "unlockClues": [
              "c1_echo_relic"
            ],
            "unlockItems": []
          },
          {
            "id": "c1_study_door",
            "label": "Kiểm tra then cài cửa & khe cửa thông sang phòng ngủ phụ",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Ở tường bên phải có một cánh cửa gỗ nối sang phòng ngủ phụ. Dưới khe cửa bạn nhặt được sợi chỉ tơ mảnh và thấy vết xước mới trên chốt sắt — hung thủ đã luồn chỉ kéo sập then khóa từ bên ngoài để dựng hiện trường phòng kín!",
            "unlockClues": [
              "c1_locked_room"
            ],
            "unlockItems": [
              "c1_silk_thread"
            ]
          },
          {
            "id": "c1_study_fireplace",
            "label": "Bới đống tro trong lò sưởi",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Giữa lớp tro nguội là góc bức thư cháy dở còn dấu sáp mặt trời khuyết. Nét chữ cứng cáp của Vance vẫn đọc rõ: \"...bằng chứng J.T. đánh tráo 2 cổ vật của Hội Quan Sát Hoàng Hôn để trả nợ...\"",
            "unlockClues": [
              "c1_burned_letter"
            ],
            "unlockItems": [
              "c1_burned_note"
            ]
          }
        ]
      },
      "workshop": {
        "id": "workshop",
        "name": "Xưởng & Cầu thang phụ",
        "subtitle": "Tầng trệt & lối đi người hầu",
        "desc": "Xưởng sửa đồng hồ của ông Barnaby nằm sát cầu thang gỗ hẹp của người hầu — lối này dẫn thẳng lên phòng ngủ phụ tầng 2 mà không qua phòng khách.",
        "spots": [
          {
            "id": "c1_workshop_stairs",
            "label": "Soi kỹ bậc cầu thang gỗ lối người hầu",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Ở góc khuất chân cầu thang có dấu giày da đế phẳng (kiểu giày bác sĩ/quý tộc, không phải ủng đế dày của thợ) cùng lọ thủy tinh rỗng thoang thoảng mùi lá Ô Đầu trắng — độc gây ngừng tim nhanh và không mùi khi pha vào trà bạc hà.",
            "unlockClues": [
              "c1_poison_vial"
            ],
            "unlockItems": [
              "c1_vial"
            ]
          },
          {
            "id": "c1_workshop_bench",
            "label": "Kiểm tra bàn thợ của ông Barnaby",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Trên bàn có sổ ghi giờ làm việc đều đặn tới 22:00, mỏ lết dính dầu máy và một đôi Găng tay lụa cách ly dùng cầm cổ vật nhạy cảm. Bạn lấy đôi găng tay này mang theo.",
            "unlockClues": [],
            "unlockItems": [
              "c1_gloves"
            ]
          }
        ]
      },
      "basement": {
        "id": "basement",
        "name": "Tầng hầm lưu trữ",
        "subtitle": "Kho cổ vật & sổ sách",
        "desc": "Không khí ẩm thấp và tối. Đây là nơi Arthur Vance cất giữ bộ sưu tập dị vật hiếm cùng sổ sách tài chính gia đình.",
        "spots": [
          {
            "id": "c1_basement_cabinet",
            "label": "Kiểm tra tủ trưng bày cổ vật & sổ ghi chép",
            "costTime": 1,
            "costSanity": 8,
            "resultText": "Hai ô kính trưng bày cổ vật của Hội đã bị tráo bằng đồ giả! Cuốn sổ cạnh đó ghi về \"Dị vật Hồi Âm\": khi vặn cót sẽ phát lặp lại âm thanh cuối cùng trong phòng suốt đúng 30 phút rồi tự nứt vỡ. Ký hiệu cấm trong sổ làm đầu bạn nhức nhẹ (-8 Lý trí).",
            "unlockClues": [
              "c1_echo_relic",
              "c1_swapped_relics"
            ],
            "unlockItems": []
          },
          {
            "id": "c1_basement_corner",
            "label": "Xem vết bụi than & cuốn sổ trên thùng gỗ",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Trên nắp thùng phủ bụi than có vết bàn tay nhỏ mới chạm gần đây. Bên dưới là cuốn sổ nợ chi chít mực đỏ của cô cháu gái Clara Vance.",
            "unlockClues": [
              "c1_clara_basement"
            ],
            "unlockItems": [
              "c1_debt_book"
            ]
          }
        ]
      }
    },
    "suspects": {
      "clara": {
        "id": "clara",
        "name": "Clara Vance (26 tuổi)",
        "role": "Cháu gái & Người thừa kế",
        "initialDesc": "Clara ngồi thu mình trên ghế sô pha, gấu váy còn vương chút bụi đen từ tầng hầm.",
        "questions": [
          {
            "id": "c1_clara_q1",
            "label": "Hỏi về thời gian biểu tối qua (21:30 – 23:00)",
            "answer": "\"Tôi đọc sách ở phòng khách tầng 1 suốt tối. Khoảng 22:35, tôi vẫn nghe rõ tiếng chú Arthur ho khan và tiếng lật trang sách trên thư phòng tầng 2 nên không lên gõ cửa.\""
          },
          {
            "id": "c1_clara_q2",
            "label": "Hỏi về những việc bất thường chiều qua",
            "answer": "\"Chiều qua chú rất căng thẳng, đóng cửa cãi nhau với một vị khách rồi tối lại gọi bác sĩ Julian tới khám.\""
          }
        ],
        "evidenceResponses": {
          "c1_debt_book": {
            "text": "Clara tái mặt: \"Được rồi! Lúc 22:00 tôi lén xuống tầng hầm xem chú có cắt quyền thừa kế không, nhưng tôi không giết chú! Lúc 22:35 quay lại phòng khách tôi còn nghe tiếng chú ho... Khoan đã, nghĩ lại mới thấy lạ: tiếng ho và tiếng lật giấy lặp lại ĐỀU ĐẶN y hệt nhau cứ đúng 4 phút một lần như máy hát vậy!\"",
            "unlockClues": [
              "c1_looping_sound"
            ]
          },
          "c1_clara_basement": {
            "text": "Clara cúi đầu nhận việc xuống hầm lúc 22:00 và chợt nhớ ra: \"Tiếng ho lúc 22:35 từ trên tầng nghe rất máy móc, lặp đi lặp lại đúng nhịp 4 phút một lần!\"",
            "unlockClues": [
              "c1_looping_sound"
            ]
          },
          "c1_burned_note": {
            "text": "\"Đúng nét chữ chú Arthur! Trong nhà này chỉ có bác sĩ Julian Thorne có tên viết tắt J.T., ông ấy còn cùng hội sưu tầm cổ vật bí mật với chú tôi!\"",
            "unlockClues": []
          }
        }
      },
      "barnaby": {
        "id": "barnaby",
        "name": "Barnaby Croft (48 tuổi)",
        "role": "Thợ đồng hồ phụ việc",
        "initialDesc": "Ông Barnaby đứng khoanh tay gần lò sưởi, ngón tay còn dính dầu máy đồng hồ.",
        "questions": [
          {
            "id": "c1_barnaby_q1",
            "label": "Hỏi về những gì ông nghe thấy tối qua",
            "answer": "\"Tôi nghỉ làm ở xưởng lúc 22:00 rồi ra hiên hút tẩu. Khoảng 22:20 tôi nghe rõ tiếng kính vỡ loảng xoảng trên lầu nhưng tưởng rơi cốc. Đến 22:50 lên gõ cửa thấy khóa trái nên mới hô hoán phá cửa.\""
          },
          {
            "id": "c1_barnaby_q2",
            "label": "Hỏi về tin đồn ông bị trừ lương",
            "answer": "\"Đúng là tôi bực ông chủ chuyện tiền công, nhưng 20 năm làm thợ đồng hồ tôi chưa từng hại ai vì vài đồng bạc lẻ!\""
          }
        ],
        "evidenceResponses": {
          "c1_watch": {
            "text": "Barnaby soi đồng hồ rồi trợn mắt: \"Vô lý! Tôi nghe tiếng kính vỡ lúc 22:20, sao kim lại dừng ở 22:45? Một chiếc đồng hồ cơ đã vỡ kính kẹt kim KHÔNG BAO GIỜ chạy tiếp 25 phút được — hung thủ đã tự tay vặn kim tới 22:45 rồi mới đập vỡ mặt kính!\"",
            "unlockClues": [
              "c1_tampered_watch"
            ]
          },
          "c1_watch_2245": {
            "text": "Barnaby khẳng định chắc nịch: \"Nếu 22:20 đã có tiếng kính vỡ thì kim dừng 22:45 chắc chắn là do kẻ sát nhân cố tình chỉnh kim trước khi đập vỡ để làm giả giờ chết!\"",
            "unlockClues": [
              "c1_tampered_watch"
            ]
          },
          "c1_silk_thread": {
            "text": "\"Trò cũ của bọn trộm! Luồn chỉ tơ qua lỗ then cửa thông phòng, ra ngoài giật mạnh là then sắt tự sập khóa trái từ bên trong!\"",
            "unlockClues": []
          }
        }
      },
      "julian": {
        "id": "julian",
        "name": "Bác sĩ Julian Thorne (39 tuổi)",
        "role": "Bác sĩ riêng của nạn nhân",
        "initialDesc": "Bác sĩ Julian giữ vẻ điềm tĩnh tuyệt đối, áo choàng đen phẳng phiu, mắt thỉnh thoảng liếc đồng hồ quả quýt.",
        "questions": [
          {
            "id": "c1_julian_q1",
            "label": "Hỏi về lịch trình khám bệnh tối qua",
            "answer": "\"Tôi khám cho ông Arthur lúc 21:30 rồi rời khỏi nhà qua cửa chính lúc 22:00. Đúng 22:45 tôi ký sổ trực tại bệnh xá cách đây 15 phút đi bộ — có y tá làm chứng. Đồng hồ nạn nhân dừng lúc 22:45, tôi ngoại phạm hoàn toàn.\""
          },
          {
            "id": "c1_julian_q2",
            "label": "Hỏi về \"Hội Quan Sát Hoàng Hôn\"",
            "answer": "\"Tôi chỉ là bác sĩ bình thường. Chuyện hội kín hay cổ vật chỉ là sở thích kỳ quặc của ông Vance.\""
          }
        ],
        "evidenceResponses": {
          "c1_vial": {
            "text": "Julian bình thản: \"Một cái lọ không nhãn ở cầu thang chứng minh được gì? 22:35 cháu gái ông ấy còn nghe tiếng ho, 22:45 tôi đang ở bệnh xá!\""
          },
          "c1_burned_note": {
            "text": "Ánh mắt Julian hơi co lại trong tích tắc: \"Chữ J.T. thiếu gì người? Mà dù có mâu thuẫn, tôi vẫn có ngoại phạm lúc 22:45.\""
          },
          "c1_echo_relic": {
            "text": "Nụ cười điềm tĩnh của Julian vụt tắt! Hắn lùi một bước: \"Sao ngươi biết cơ chế của Dị vật Hồi Âm?! Không... vẫn chẳng có gì gắn ta với căn phòng lúc 22:15 cả!\"",
            "unlockClues": [
              "c1_julian_cornered"
            ]
          },
          "c1_tampered_watch": {
            "text": "Julian tái mặt thấy rõ: \"Ngươi... phát hiện kim đồng hồ bị chỉnh trước khi đập vỡ sao? Nhưng tiếng ho lúc 22:35 thì sao?\""
          },
          "c1_looping_sound": {
            "text": "Trán Julian lấm tấm mồ hôi: \"Con bé Clara đó lại để ý tới nhịp lặp 4 phút mỗi lần sao...\""
          }
        }
      }
    },
    "clues": {
      "c1_tea_poison": {
        "tag": "Thời gian",
        "title": "Tách trà độc & Giờ chết ~22:15",
        "desc": "Tách trà có cặn độc không mùi; độ cứng tử thi cho thấy Vance chết khoảng 22:15."
      },
      "c1_watch_2245": {
        "tag": "Vật lý",
        "title": "Đồng hồ vỡ dừng ở 22:45",
        "desc": "Mặt kính vỡ, kim dừng 22:45 — mâu thuẫn với tiếng kính vỡ Barnaby nghe lúc 22:20."
      },
      "c1_tampered_watch": {
        "tag": "Lời khai",
        "title": "Chứng cứ giả mạo giờ chết",
        "desc": "Barnaby xác nhận đồng hồ bị chỉnh tới 22:45 TRƯỚC KHI bị đập vỡ mặt kính lúc 22:20."
      },
      "c1_frost_relic": {
        "tag": "Huyền bí",
        "title": "Sương muối quanh Mặt dây chuyền",
        "desc": "Vành đồng \"Con Mắt Không Mi\" nứt đôi và phủ sương muối lạnh bất thường."
      },
      "c1_echo_relic": {
        "tag": "Huyền bí",
        "title": "Quy luật Dị vật Hồi Âm (30 phút)",
        "desc": "Vặn cót sẽ phát lặp lại âm thanh cuối cùng trong phòng suốt đúng 30 phút (22:15 → 22:45)."
      },
      "c1_looping_sound": {
        "tag": "Lời khai",
        "title": "Tiếng ho lặp đều mỗi 4 phút",
        "desc": "Clara xác nhận tiếng ho lúc 22:35 lặp lại máy móc cứ 4 phút một lần."
      },
      "c1_locked_room": {
        "tag": "Vật lý",
        "title": "Mánh phòng kín bằng chỉ tơ",
        "desc": "Hung thủ thoát qua phòng ngủ phụ rồi giật sợi chỉ qua khe cửa kéo sập then khóa."
      },
      "c1_burned_letter": {
        "tag": "Động cơ",
        "title": "Mảnh thư tố cáo \"J.T.\"",
        "desc": "Vance định tố cáo J.T. đánh tráo 2 cổ vật của Hội Quan Sát Hoàng Hôn."
      },
      "c1_poison_vial": {
        "tag": "Vật lý",
        "title": "Lọ độc Ô Đầu trắng & Dấu giày đế phẳng",
        "desc": "Tìm thấy ở cầu thang phụ dẫn thẳng lên phòng ngủ thông với thư phòng."
      },
      "c1_swapped_relics": {
        "tag": "Động cơ",
        "title": "2 cổ vật trong hầm bị tráo giả",
        "desc": "Tủ tầng hầm bị đánh tráo đúng như lời thư cháy dở tố cáo."
      },
      "c1_clara_basement": {
        "tag": "Nhiễu",
        "title": "Clara lén xuống hầm lúc 22:00",
        "desc": "Clara xuống xem sổ nợ vì sợ mất quyền thừa kế (chứng cứ đánh lạc hướng)."
      },
      "c1_julian_cornered": {
        "tag": "Lời khai",
        "title": "Julian hoảng loạn về Dị vật Hồi Âm",
        "desc": "Julian lộ rõ sơ hở khi bị vạch trần cơ chế dị vật."
      },
      "c1_secret_clara": {
        "tag": "Bí mật sâu thẳm",
        "title": "Bí mật Clara: Tiếng giày da trên cầu thang phụ",
        "desc": "Khi vỡ giới hạn tâm lý, Clara thú nhận lúc 22:00 ở tầng hầm cô nghe tiếng bước giày da đế mỏng đi nhanh lên cầu thang phụ người hầu — không thể là ủng thợ của ông Barnaby."
      },
      "c1_secret_barnaby": {
        "tag": "Bí mật sâu thẳm",
        "title": "Bí mật Barnaby: Vô tình dạy Julian mánh chỉ tơ",
        "desc": "Ông Barnaby nghẹn giọng thú nhận tháng trước lúc say rượu từng khoe thủ thuật luồn chỉ tơ khóa cửa phòng kín với Bác sĩ Julian."
      },
      "c1_secret_julian": {
        "tag": "Bí mật sâu thẳm",
        "title": "Bí mật Julian: Gia sản khánh kiệt vì dị vật cấm",
        "desc": "Julian sụp đổ thú nhận đã cầm cố gia sản vì thí nghiệm dị vật thất bại, bị Hội ép trả cổ vật trong 48 giờ nên vòng cầu thang phụ đầu độc Vance lúc 22:05."
      }
    },
    "items": {
      "c1_watch": {
        "name": "Đồng hồ bỏ túi (22:45)",
        "desc": "Vỡ mặt kính, kim dừng 22:45."
      },
      "c1_silk_thread": {
        "name": "Sợi chỉ tơ mảnh",
        "desc": "Dùng giật sập then khóa từ bên ngoài."
      },
      "c1_burned_note": {
        "name": "Mảnh giấy dấu sáp",
        "desc": "Ghi \"...J.T. đánh tráo 2 cổ vật của Hội...\"."
      },
      "c1_vial": {
        "name": "Lọ độc Ô Đầu trắng",
        "desc": "Nhặt tại chân cầu thang phụ."
      },
      "c1_gloves": {
        "name": "Găng tay lụa cách ly",
        "desc": "Giảm mạnh tổn thương Lý trí khi chạm dị vật."
      },
      "c1_debt_book": {
        "name": "Sổ nợ của Clara",
        "desc": "Tìm thấy trên thùng gỗ tầng hầm."
      }
    },
    "hints": [
      {
        "missingClue": "c1_tampered_watch",
        "text": "Hãy lấy Đồng hồ vỡ ở Thư phòng rồi đem đối chất với người am hiểu đồng hồ nhất (ông Barnaby)."
      },
      {
        "missingClue": "c1_echo_relic",
        "text": "Kiểm tra kỹ Dị vật ở Thư phòng (nhớ tìm găng tay ở Xưởng trước) hoặc đọc sổ ghi chép trong Tầng hầm."
      },
      {
        "missingClue": "c1_looping_sound",
        "text": "Lấy cuốn Sổ nợ ở Tầng hầm đem đối chất với Clara để cô ta khai thật chi tiết âm thanh nghe thấy lúc 22:35."
      },
      {
        "missingClue": "c1_burned_letter",
        "text": "Đừng bỏ qua đống tro lò sưởi ở Thư phòng và bậc cầu thang phụ ở Xưởng."
      }
    ],
    "accusation": {
      "culprits": [
        {
          "value": "clara",
          "label": "Clara Vance (Cháu gái nạn nhân)"
        },
        {
          "value": "barnaby",
          "label": "Barnaby Croft (Thợ đồng hồ phụ việc)"
        },
        {
          "value": "julian",
          "label": "Bác sĩ Julian Thorne (Bác sĩ riêng)"
        }
      ],
      "mechanisms": [
        {
          "value": "curse",
          "label": "Dị vật Hồi Âm tự phát nổ giết nạn nhân từ xa lúc 22:45"
        },
        {
          "value": "poison_echo",
          "label": "Đầu độc trà lúc 22:05 (chết 22:15), chỉnh đồng hồ 22:45 + vặn Dị vật Hồi Âm giả tiếng sống & khóa cửa bằng chỉ tơ"
        },
        {
          "value": "wrench",
          "label": "Đánh bằng mỏ lết lúc 22:20 rồi trèo ra cửa sổ thư phòng"
        }
      ],
      "motives": [
        {
          "value": "debt",
          "label": "Tranh chấp quyền thừa kế & cuốn sổ nợ ở tầng hầm"
        },
        {
          "value": "salary",
          "label": "Trả thù vì bị trừ lương & mỏ lết dính dầu máy"
        },
        {
          "value": "relic_theft",
          "label": "Bịt đầu mối đánh tráo 2 cổ vật của Hội Quan Sát Hoàng Hôn (Thư cháy dở + Lọ độc)"
        }
      ],
      "answer": {
        "culprit": "julian",
        "mechanism": "poison_echo",
        "motive": "relic_theft"
      },
      "answerLabels": {
        "culprit": "Bác sĩ Julian Thorne",
        "mechanism": "Đầu độc trà lúc 22:05 (chết 22:15), chỉnh đồng hồ 22:45 + Dị vật Hồi Âm + chỉ tơ",
        "motive": "Bịt đầu mối đánh tráo 2 cổ vật của Hội Quan Sát Hoàng Hôn"
      },
      "truthParagraphs": [
        "1. Bác sĩ Julian Thorne bị Arthur Vance phát hiện đánh tráo 2 cổ vật của Hội Quan Sát Hoàng Hôn để trả nợ ngầm, nên Vance viết thư tố cáo.",
        "2. Giả vờ rời cửa chính lúc 22:00, Julian vòng cầu thang phụ lên phòng ngủ thông thư phòng lúc 22:05, pha độc Ô Đầu trắng vào trà bạc hà khiến Vance tử vong lúc 22:15.",
        "3. Để tạo chứng cứ ngoại phạm ở bệnh xá lúc 22:45, hắn đốt thư tố cáo, vặn kim đồng hồ tới 22:45 rồi đập vỡ lúc 22:20, đồng thời vặn cót Dị vật Hồi Âm để phát lặp tiếng ho suốt 30 phút.",
        "4. Cuối cùng hắn rút qua phòng ngủ phụ, dùng sợi chỉ tơ giật sập then sắt cửa thư phòng để dựng hiện trường phòng kín."
      ]
    }
  },
  {
    "id": "case02",
    "code": "Vụ Án #02",
    "date": "02/12/1889",
    "title": "Bức Họa Khô Máu Tại Phòng Triển Lãm Đỏ",
    "difficultyLabel": "★★★☆☆ Trung bình",
    "teaser": "Họa sĩ Edgar Moreau chết trong phòng tranh khóa kín không một ai ra vào suốt 90 phút, miệng mỉm cười trước bức tranh còn ướt nét sơn đỏ.",
    "brief": "<strong>22:30 đêm mưa 02/12/1889.</strong> Họa sĩ nổi tiếng <strong>Edgar Moreau</strong> tử vong trong Phòng Triển Lãm Đỏ. Bảo vệ trực cửa khẳng định từ 21:00 đến 22:30 không ai vào phòng trừ Edgar lúc 21:15. Hãy tìm ra <strong>Hung thủ</strong>, <strong>Cơ chế giết người từ xa</strong> và <strong>Động cơ</strong>.",
    "startLog": "22:45 — Mùi dầu thông ngọt lịm bao trùm Phòng Triển Lãm Đỏ. Hãy điều tra bí ẩn cái chết không kẻ đột nhập này trong 20 lượt.",
    "maxTime": 20,
    "maxSanity": 100,
    "defaultLocation": "gallery",
    "sanityFailTip": "Hãy tìm Khăn tẩm giấm thảo mộc trong Kho Pha Màu trước khi áp sát quan sát bức tranh \"Nữ Bá Tước Đeo Mặt Nạ\".",
    "locations": {
      "gallery": {
        "id": "gallery",
        "name": "Phòng Triển Lãm Đỏ",
        "subtitle": "Hiện trường tử vong",
        "desc": "Căn phòng không cửa sổ, cửa chính đóng kín. Thi thể Edgar Moreau gục dưới giá vẽ, khóe miệng cong lên nụ cười mãn nguyện kỳ dị. Chiếc đèn sưởi khí đốt sát giá vẽ đang cháy rực lửa xanh bất thường, tỏa hơi nóng hầm hập.",
        "spots": [
          {
            "id": "c2_gallery_body",
            "label": "Khám thi thể Edgar & vệt sơn đỏ trên bức tranh",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Môi Edgar hơi tím tái (dấu hiệu ngạt khí/liệt hô hấp) nhưng vẻ mặt đầy hưng phấn ảo giác. Trên tay phải nạn nhân dính đầy sơn đỏ tươi — khớp hoàn toàn với vệt sơn nguệch ngoạc trên bức tranh. Nghĩa là chính Edgar tự quệt tay trong cơn mê sảng trước khi gục xuống!",
            "unlockClues": [
              "c2_ecstasy_death"
            ],
            "unlockItems": []
          },
          {
            "id": "c2_gallery_heater",
            "label": "Kiểm tra đèn sưởi khí đốt & khay dung môi bên cạnh",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Van hẹn giờ cơ học trên đèn sưởi khí đã bị chỉnh để tự động mở lớn hết công suất từ 21:30! Ngay trên nắp chụp nóng bỏng của đèn đặt chiếc đĩa pha màu có dung dịch dầu thông đã bốc hơi gần cạn, để lại cặn phấn màu tím hồng tỏa mùi ngọt lịm kỳ lạ.",
            "unlockClues": [
              "c2_heater_timer"
            ],
            "unlockItems": [
              "c2_pink_residue"
            ]
          },
          {
            "id": "c2_gallery_painting",
            "label": "Áp sát soi chi tiết bức \"Nữ Bá Tước Đeo Mặt Nạ\"",
            "costTime": 1,
            "costSanity": 26,
            "reducedSanityWithItem": {
              "itemId": "c2_vinegar_cloth",
              "newCost": 4
            },
            "resultTextWithItem": "Bịt Khăn tẩm giấm thảo mộc lên mũi, bạn giữ tỉnh táo (-4 Lý trí) và phát hiện lớp sơn đỏ ở viền mặt nạ có ánh kim kỳ dị giống Bột Mộng Điệp, đồng thời ở góc dưới bức tranh có chữ ký ẩn của nghệ sĩ cổ thế kỷ 17 bị sơn mới vẽ giả đè lên tinh vi!",
            "resultTextNoItem": "Hơi ngọt từ bức tranh xộc thẳng lên não khiến bạn thấy mặt nạ trong tranh như đang cười nhạo mình (-26 Lý trí)! Trong cơn choáng, bạn vẫn nhận ra bức tranh cổ này thực chất là tranh giả tinh vi, pha thứ bột sắc tố dị thường có ánh kim!",
            "unlockClues": [
              "c2_fake_masterpiece"
            ],
            "unlockItems": []
          }
        ]
      },
      "atelier": {
        "id": "atelier",
        "name": "Kho Pha Màu & Xưởng Phục Chế",
        "subtitle": "Khu vực chuẩn bị họa cụ",
        "desc": "Nơi trợ lý pha chế sơn, bảo quản dung môi và cất giữ khung tranh cũ. Bàn pha màu được lau dọn sạch sẽ đến mức đáng ngờ.",
        "spots": [
          {
            "id": "c2_atelier_shelf",
            "label": "Tìm đồ bảo hộ & kiểm tra kệ dung môi",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Bạn lấy được chiếc Khăn tẩm giấm thảo mộc chuyên chống hơi sơn độc. Trên kệ, chai dầu thông thường vẫn còn nguyên niêm phong mới, nhưng chai dự phòng đặt ở vị trí dễ lấy nhất lại mất tăm.",
            "unlockClues": [],
            "unlockItems": [
              "c2_vinegar_cloth"
            ]
          },
          {
            "id": "c2_atelier_bin",
            "label": "Kiểm tra sọt rác giấy vụn dưới bàn làm việc",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Bạn ghép lại được bản nháp bức thư viết tay của Edgar định gửi cảnh sát sáng mai: \"...Toàn bộ tranh cổ giả mạo bán cho các thành viên Hội Quan Sát Hoàng Hôn đều do trợ lý Henriette tự ý đánh tráo sau lưng tôi...\" — Edgar định biến trợ lý thành vật thế thân!",
            "unlockClues": [
              "c2_scapegoat_draft"
            ],
            "unlockItems": [
              "c2_draft_letter"
            ]
          },
          {
            "id": "c2_atelier_box",
            "label": "Soi đáy hộp đựng cọ riêng của trợ lý Henriette",
            "costTime": 1,
            "costSanity": 10,
            "resultText": "Dưới lớp nhung hai đáy của hộp cọ giấu một tờ biên nhận chợ đen mua \"Bột Sắc Tố Mộng Điệp\" (dị vật nghiền từ cánh bướm sương mù — bốc hơi khi gặp nhiệt cao sẽ gây ảo giác rồi liệt hô hấp trong phòng kín) và một mảnh vải dính cặn phấn tím hồng! Đọc chú giải dị vật làm đầu bạn ong ong (-10 Lý trí).",
            "unlockClues": [
              "c2_moth_pigment"
            ],
            "unlockItems": [
              "c2_black_receipt"
            ]
          }
        ]
      },
      "corridor": {
        "id": "corridor",
        "name": "Hành Lang & Bàn Bảo Vệ",
        "subtitle": "Lối vào duy nhất",
        "desc": "Sảnh dài lát đá cẩm thạch nối cửa chính với Phòng Triển Lãm Đỏ. Sổ ghi ra vào của bảo vệ đặt ngay cửa phòng tranh.",
        "spots": [
          {
            "id": "c2_corridor_log",
            "label": "Đọc sổ trực của bảo vệ phòng tranh",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Sổ ghi rõ: 20:30 Beatrice cãi nhau với Edgar ở sảnh rồi ra về lúc 20:40. 20:50 Henriette mang khay sơn mới vào đặt sẵn trong Phòng Triển Lãm rồi ra lúc 20:58. 21:15 Edgar tự vào khóa cửa vẽ tranh. Từ đó tới 22:30 KHÔNG AI mở cửa.",
            "unlockClues": [
              "c2_guard_log"
            ],
            "unlockItems": []
          },
          {
            "id": "c2_corridor_vase",
            "label": "Kiểm tra bồn hoa gần lối ra hành lang",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Trong bồn hoa có vài mảnh giấy phác thảo bị xé vụn kèm lời nhắn mùi mẫn của Edgar gửi Beatrice — cùng một chiếc khăn tay thêu chữ V dính vệt sơn Xanh Prussian (không phải đỏ hay tím hồng).",
            "unlockClues": [
              "c2_corridor_redherring"
            ],
            "unlockItems": [
              "c2_torn_sketch"
            ]
          }
        ]
      }
    },
    "suspects": {
      "beatrice": {
        "id": "beatrice",
        "name": "Beatrice Laine (24 tuổi)",
        "role": "Người mẫu tranh & Tình cũ",
        "initialDesc": "Beatrice khoác áo choàng lông vũ, đôi mắt đỏ hoe nhưng tỏ ra sốt ruột muốn rời khỏi đây.",
        "questions": [
          {
            "id": "c2_bea_q1",
            "label": "Hỏi về cuộc cãi vã lúc 20:30 ở hành lang",
            "answer": "\"Tôi chỉ đến đòi lại các bức phác thảo riêng tư vì tháng sau tôi kết hôn với người khác. Edgar giữ chúng để dọa tôi, tôi tức giận cãi nhau rồi bỏ về lúc 20:40!\""
          },
          {
            "id": "c2_bea_q2",
            "label": "Hỏi về thái độ của Edgar những ngày gần đây",
            "answer": "\"Gần đây ông ta rất lo sợ vì bị nhà buôn tranh Victor Hale nghi ngờ chất lượng mấy bức tranh cổ ông ta vừa bán.\""
          }
        ],
        "evidenceResponses": {
          "c2_torn_sketch": {
            "text": "Beatrice bật khóc: \"Đúng là tôi giật lại bức phác thảo đó rồi xé vứt vào bồn hoa trước khi về! Nhưng tôi rời khỏi tòa nhà từ 20:40, bảo vệ làm chứng rõ ràng, tôi không hề bước chân vào phòng tranh!\""
          },
          "c2_fake_masterpiece": {
            "text": "\"Tôi từng nghe Edgar khoe với Henriette rằng hai người họ phối hợp vẽ giả tranh cổ để bán giá cắt cổ cho mấy ông lớn trong Hội Quan Sát Hoàng Hôn!\"",
            "unlockClues": [
              "c2_forgery_duo"
            ]
          }
        }
      },
      "victor": {
        "id": "victor",
        "name": "Victor Hale (52 tuổi)",
        "role": "Nhà buôn tranh & Khách hàng",
        "initialDesc": "Ông Victor đeo nhẫn vàng to, tay áo khoác có một vệt sơn màu xanh đậm mờ mờ.",
        "questions": [
          {
            "id": "c2_vic_q1",
            "label": "Hỏi vì sao ông có mặt ở tòa nhà tối nay",
            "answer": "\"Tôi hẹn gặp Edgar lúc 22:30 để đối chất chuyện bức tranh tôi mua tuần trước có dấu hiệu là hàng giả. Tôi còn chưa kịp vào phòng thì bảo vệ đã phá cửa thấy ông ta chết rồi!\""
          },
          {
            "id": "c2_vic_q2",
            "label": "Hỏi về vết sơn trên tay áo ông",
            "answer": "\"Ồ, lúc 22:15 đứng đợi ở sảnh ngoài tôi sơ ý quệt vào bức tranh phong cảnh biển mới treo chưa khô sơn xanh thôi.\""
          }
        ],
        "evidenceResponses": {
          "c2_fake_masterpiece": {
            "text": "Victor đập bàn: \"Quả nhiên là tranh giả! Hèn chi chiều nay tôi vừa dọa báo cảnh sát kiểm định, Edgar đã hốt hoảng bảo sáng mai sẽ nộp cho tôi danh tính kẻ làm giả thực sự!\"",
            "unlockClues": [
              "c2_victor_threat"
            ]
          },
          "c2_pink_residue": {
            "text": "Victor nhăn mũi: \"Thứ bột tím hồng này không phải sơn vẽ bình thường! Trong giới sưu tầm dị vật, tôi nghe đồn có loại bột tên Mộng Điệp tỏa độc khi gặp nhiệt cao — chỉ những tay pha màu sành sỏi mới biết cách trộn vào dầu thông!\"",
            "unlockClues": [
              "c2_victor_expert"
            ]
          }
        }
      },
      "henriette": {
        "id": "henriette",
        "name": "Henriette Sol (31 tuổi)",
        "role": "Trợ lý pha màu & Phục chế tranh",
        "initialDesc": "Henriette mặc tạp dề sạch bóng, gương mặt bình thản lạnh lùng, hai bàn tay giấu sau lưng.",
        "questions": [
          {
            "id": "c2_hen_q1",
            "label": "Hỏi về việc cô vào phòng tranh lúc 20:50",
            "answer": "\"Công việc hằng tối của tôi là đặt sẵn khay màu, dung môi dầu thông và bật đèn sưởi cho thầy Edgar trước khi ông ấy vào vẽ lúc 21:15. Xong lúc 20:58 tôi về phòng nghỉ ở tầng trên luôn.\""
          },
          {
            "id": "c2_hen_q2",
            "label": "Hỏi xem cô có biết về vụ tranh cổ giả không",
            "answer": "\"Tôi chỉ là trợ lý pha sơn theo lệnh thầy. Mọi giao dịch mua bán tranh cổ tôi không hề dính líu.\""
          }
        ],
        "evidenceResponses": {
          "c2_draft_letter": {
            "text": "Ánh mắt Henriette bỗng sắc lạnh đáng sợ: \"Lão già vô ơn đó... Bao năm tôi đổ công phục chế giả cho lão hưởng tiền, tới lúc bị lộ lão lại định đẩy tôi vào tù một mình sao? Nhưng đó vẫn chỉ là bản nháp, tôi không hề ở trong phòng lúc 21:15 đến 22:30!\""
          },
          "c2_pink_residue": {
            "text": "Henriette thoáng khựng lại rồi cãi: \"Chắc thầy Edgar tự pha thử màu mới thôi, liên quan gì tới tôi?\""
          },
          "c2_black_receipt": {
            "text": "Henriette cứng họng, hai tay run lên thấy rõ: \"Ngươi... ngươi lục đáy hộp cọ của ta sao?! Chết tiệt... Nếu đèn sưởi bật từ 21:30 thì đúng là hơi Mộng Điệp sẽ tự bốc lên mà ta chẳng cần có mặt trong phòng!\"",
            "unlockClues": [
              "c2_henriette_broken"
            ]
          },
          "c2_heater_timer": {
            "text": "Sắc mặt Henriette trắng bệch: \"Van hẹn giờ đèn sưởi... Ta cứ nghĩ hơi nóng sẽ làm tan sạch mọi dấu vết rồi chứ!\""
          }
        }
      }
    },
    "clues": {
      "c2_ecstasy_death": {
        "tag": "Vật lý",
        "title": "Chết ngạt trong ảo giác + Tự quệt sơn",
        "desc": "Môi tím tái, mặt cười dị thường; tay Edgar dính sơn đỏ khớp vệt quệt trên tranh."
      },
      "c2_heater_timer": {
        "tag": "Thời gian",
        "title": "Đèn sưởi cài hẹn giờ 21:30 & Cặn tím hồng",
        "desc": "Đèn khí bị chỉnh tự tăng nhiệt lúc 21:30, làm bốc hơi đĩa dung môi có cặn phấn tím hồng."
      },
      "c2_fake_masterpiece": {
        "tag": "Động cơ",
        "title": "Bức tranh cổ bị làm giả tinh vi",
        "desc": "Dưới lớp sơn mới là chữ ký giả mạo họa sĩ thế kỷ 17 để lừa bán cho giới thượng lưu."
      },
      "c2_scapegoat_draft": {
        "tag": "Động cơ",
        "title": "Thư nháp Edgar định đổ tội cho Henriette",
        "desc": "Edgar chuẩn bị báo cảnh sát đổ toàn bộ tội làm giả tranh lên đầu trợ lý Henriette."
      },
      "c2_moth_pigment": {
        "tag": "Huyền bí",
        "title": "Biên nhận mua Bột Mộng Điệp của Henriette",
        "desc": "Giấu dưới đáy hộp cọ: bột dị vật gặp nhiệt cao sẽ bốc hơi gây ảo giác và liệt hô hấp trong phòng kín."
      },
      "c2_guard_log": {
        "tag": "Thời gian",
        "title": "Sổ bảo vệ: Henriette vào phòng lúc 20:50",
        "desc": "Henriette là người cuối cùng sắp đặt khay sơn và đèn sưởi trước khi Edgar khóa cửa lúc 21:15."
      },
      "c2_corridor_redherring": {
        "tag": "Nhiễu",
        "title": "Phác thảo bị xé & Khăn dính sơn xanh",
        "desc": "Beatrice chỉ đòi thư tình cũ; vết sơn trên áo Victor là sơn xanh ở sảnh ngoài."
      },
      "c2_forgery_duo": {
        "tag": "Lời khai",
        "title": "Beatrice xác nhận bộ đôi làm tranh giả",
        "desc": "Edgar và Henriette từng hợp tác làm giả tranh cổ bán cho Hội Quan Sát Hoàng Hôn."
      },
      "c2_victor_threat": {
        "tag": "Thời gian",
        "title": "Victor dọa báo cảnh sát chiều hôm đó",
        "desc": "Edgar hứa sáng mai sẽ giao nộp kẻ làm giả thực sự cho Victor."
      },
      "c2_victor_expert": {
        "tag": "Huyền bí",
        "title": "Victor nhận diện cơ chế hơi độc nhiệt",
        "desc": "Chỉ thợ pha màu sành sỏi mới biết trộn Bột Mộng Điệp vào dầu thông."
      },
      "c2_henriette_broken": {
        "tag": "Lời khai",
        "title": "Henriette sụp đổ trước biên nhận chợ đen",
        "desc": "Henriette không thể chối cãi việc mua Bột Mộng Điệp."
      },
      "c2_secret_beatrice": {
        "tag": "Bí mật sâu thẳm",
        "title": "Bí mật Beatrice: Ánh mắt căm hận của Henriette",
        "desc": "Beatrice khai chiều qua khi quay lại lấy khăn, cô thấy Henriette đọc bản nháp thư trong sọt rác và lẩm bẩm \"Lão sẽ trả giá bằng chính bức tranh cuối cùng\"."
      },
      "c2_secret_victor": {
        "tag": "Bí mật sâu thẳm",
        "title": "Bí mật Victor: Mối chợ đen xác nhận nữ trợ lý mua bột",
        "desc": "Victor thú nhận từng giới thiệu đầu mối bán Bột Mộng Điệp chợ đen, và tuần trước tay buôn báo có một nữ trợ lý mặc tạp dề xưởng vẽ tới mua đúng liều chí mạng."
      },
      "c2_secret_henriette": {
        "tag": "Bí mật sâu thẳm",
        "title": "Bí mật Henriette: 7 năm làm cái bóng vẽ thuê",
        "desc": "Henriette bật cười trong nước mắt: suốt 7 năm chính cô tạo danh tiếng cho Edgar nhưng lại bị lão viết thư đẩy đi tù một mình, nên cô cài bẫy đèn sưởi 21:30."
      }
    },
    "items": {
      "c2_vinegar_cloth": {
        "name": "Khăn tẩm giấm thảo mộc",
        "desc": "Chống hơi độc & giảm mất Lý trí khi soi tranh."
      },
      "c2_pink_residue": {
        "name": "Mẫu cặn phấn tím hồng",
        "desc": "Lấy từ đĩa dung môi đặt trên đèn sưởi."
      },
      "c2_draft_letter": {
        "name": "Bản nháp thư đổ tội",
        "desc": "Ghép lại từ sọt rác: Edgar định đẩy tội cho Henriette."
      },
      "c2_black_receipt": {
        "name": "Biên nhận Bột Mộng Điệp",
        "desc": "Giấu dưới đáy hộp cọ của Henriette."
      },
      "c2_torn_sketch": {
        "name": "Bức phác thảo bị xé",
        "desc": "Tìm thấy trong bồn hoa hành lang."
      }
    },
    "hints": [
      {
        "missingClue": "c2_guard_log",
        "text": "Hãy kiểm tra Sổ trực bảo vệ ở Hành lang để biết chính xác ai đã vào Phòng Triển Lãm trước 21:15."
      },
      {
        "missingClue": "c2_heater_timer",
        "text": "Quan sát kỹ chiếc đèn sưởi khí đốt và khay dung môi ngay cạnh giá vẽ trong Phòng Triển Lãm Đỏ."
      },
      {
        "missingClue": "c2_moth_pigment",
        "text": "Khám kỹ Kho Pha Màu — đặc biệt là sọt rác và đáy hộp cọ của trợ lý."
      },
      {
        "missingClue": "c2_henriette_broken",
        "text": "Mang Biên nhận Bột Mộng Điệp hoặc Bản nháp thư đổ tội ra đối chất trực tiếp với Henriette!"
      }
    ],
    "accusation": {
      "culprits": [
        {
          "value": "beatrice",
          "label": "Beatrice Laine (Người mẫu & tình cũ)"
        },
        {
          "value": "victor",
          "label": "Victor Hale (Nhà buôn tranh)"
        },
        {
          "value": "henriette",
          "label": "Henriette Sol (Trợ lý pha màu)"
        }
      ],
      "mechanisms": [
        {
          "value": "sneak_in",
          "label": "Lẻn vào phòng lúc 22:00 bằng chìa khóa dự phòng rồi bóp cổ nạn nhân"
        },
        {
          "value": "moth_heater",
          "label": "Đặt sẵn Bột Mộng Điệp pha dầu thông lúc 20:50 + hẹn giờ đèn sưởi tăng nhiệt lúc 21:30 tạo khí độc ảo giác trong phòng kín"
        },
        {
          "value": "cursed_mask",
          "label": "Bức tranh tự sinh linh hồn bóp cổ họa sĩ lúc nửa đêm"
        }
      ],
      "motives": [
        {
          "value": "love_revenge",
          "label": "Trả thù tình cảm vì bị giữ bức phác thảo riêng tư"
        },
        {
          "value": "refund",
          "label": "Đòi lại tiền mua bức tranh giả & khăn dính sơn xanh"
        },
        {
          "value": "scapegoat",
          "label": "Tránh bị Edgar đổ toàn bộ tội làm giả tranh cổ cho Hội (Thư nháp đổ tội + Biên nhận Mộng Điệp)"
        }
      ],
      "answer": {
        "culprit": "henriette",
        "mechanism": "moth_heater",
        "motive": "scapegoat"
      },
      "answerLabels": {
        "culprit": "Henriette Sol (Trợ lý pha màu)",
        "mechanism": "Đặt sẵn Bột Mộng Điệp lúc 20:50 + hẹn giờ đèn sưởi 21:30 làm bốc hơi độc trong phòng kín",
        "motive": "Tránh bị Edgar đổ toàn bộ tội làm giả tranh cổ cho Hội"
      },
      "truthParagraphs": [
        "1. Edgar Moreau và trợ lý Henriette Sol cùng làm giả tranh cổ bán cho giới quý tộc và Hội Quan Sát Hoàng Hôn. Khi Victor Hale nghi ngờ và dọa báo cảnh sát, Edgar lén viết nháp thư định đổ hết tội cho Henriette.",
        "2. Phát hiện bản nháp bị vò nát, Henriette mua Bột Sắc Tố Mộng Điệp từ chợ đen. Lúc 20:50 khi vào chuẩn bị phòng vẽ, cô ta tráo dầu thông bằng hỗn hợp Mộng Điệp đặt lên nắp đèn sưởi và cài van hẹn giờ tăng lửa lúc 21:30.",
        "3. Khi Edgar tự khóa cửa ngồi vẽ lúc 21:15, hơi độc bốc lên từ 21:30 khiến ông rơi vào ảo giác hưng phấn, tự quệt sơn đỏ lên tranh rồi liệt hô hấp tử vong lúc 22:00 — trong khi Henriette có chứng cứ ngoại phạm tuyệt đối ở tầng trên."
      ]
    }
  },
  {
    "id": "case03",
    "code": "Vụ Án #03",
    "date": "19/12/1889",
    "title": "Chuyến Tàu Tốc Hành Bóng Đêm Số 4",
    "difficultyLabel": "★★★☆☆ Khá",
    "teaser": "Thanh tra hải quan bị sát hại trong buồng tàu hạng nhất giữa đường hầm dài. Cả hai đầu toa đều khóa và Trưởng toa nhìn chằm chằm dọc hành lang sáng đèn.",
    "brief": "<strong>23:45 đêm 19/12/1889.</strong> Trên chuyến tàu xuyên sương mù tới Cảng Bạc, <strong>Thanh tra Hải quan Marcus Bell</strong> bị đâm chết ở Buồng số 2 (Toa A). Từ 23:00–23:40 tàu chạy trong hầm, cửa nối hai đầu toa đều khóa kín và hành lang có đèn sáng. Tìm ra <strong>Hung thủ</strong>, <strong>Cách vượt hành lang vô hình</strong> và <strong>Động cơ</strong>.",
    "startLog": "23:50 — Đoàn tàu dừng khẩn cấp ngoài cửa hầm. Cả Toa A bị phong tỏa. Bạn có 20 lượt để tìm kẻ sát nhân đang ngồi ngay trong toa.",
    "maxTime": 20,
    "maxSanity": 100,
    "defaultLocation": "cabin2",
    "sanityFailTip": "Hãy tìm Kính đồng thau lọc quang trong vali của Thanh tra Marcus Bell trước khi soi trực tiếp vào vết muội tím huyền bí.",
    "locations": {
      "cabin2": {
        "id": "cabin2",
        "name": "Buồng số 2 (Hiện trường)",
        "subtitle": "Buồng ngủ của Thanh tra Marcus",
        "desc": "Thi thể Marcus Bell nằm sấp cạnh cửa buồng với một vết đâm gọn gàng sau gáy. Cửa sổ buồng chỉ kéo hé được đúng 10cm (không đủ người chui qua, nhưng đủ ném vật nhỏ ra sông trong hầm). Vali hải quan đặt trên bàn bị mở tung.",
        "spots": [
          {
            "id": "c3_c2_body",
            "label": "Kiểm tra thi thể, cửa buồng & khe cửa sổ 10cm",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Cửa buồng không có dấu hiệu cạy phá — Marcus đã tự mở cửa cho hung thủ vì tưởng người quen (hoặc Trưởng toa). Ngay bệ cửa sổ hé 10cm có một vết máu quẹt mảnh: hung thủ đã phi tang hung khí (dao găm) qua khe cửa sổ xuống sông khi tàu chạy trong hầm!",
            "unlockClues": [
              "c3_window_dispose"
            ],
            "unlockItems": []
          },
          {
            "id": "c3_c2_suitcase",
            "label": "Khám chiếc vali hải quan hai đáy của Marcus",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Ngăn bí mật dưới đáy vali đã bị lấy mất tệp hồ sơ quan trọng, chỉ còn sót lại tờ biên bản tịch thu ghi tên người giao hàng lậu: \"O.C. — Khảo cổ học Cảng Bạc\" và một chiếc Kính đồng thau lọc quang chuyên dụng để soi dị vật.",
            "unlockClues": [
              "c3_stolen_list"
            ],
            "unlockItems": [
              "c3_brass_lens",
              "c3_seizure_receipt"
            ]
          }
        ]
      },
      "corridorA": {
        "id": "corridorA",
        "name": "Hành Lang Toa Hạng Nhất",
        "subtitle": "Khu vực nối Buồng 1 → Buồng 4",
        "desc": "Hành lang hẹp trải thảm đỏ, đèn dầu treo dọc trần sáng trưng. Cuối hành lang là ghế trực của Trưởng toa Thomas Pike nhìn thẳng được hết 4 cửa buồng.",
        "spots": [
          {
            "id": "c3_corr_carpet",
            "label": "Soi kỹ thảm đỏ dọc hành lang trước các cửa buồng",
            "costTime": 1,
            "costSanity": 22,
            "reducedSanityWithItem": {
              "itemId": "c3_brass_lens",
              "newCost": 3
            },
            "resultTextWithItem": "Đeo Kính đồng thau lọc quang, mắt bạn dịu hẳn (-3 Lý trí) và thấy rõ vệt bụi muội tím phát sáng mờ dẫn thành một đường thẳng từ cửa Buồng số 4 tới Buồng số 2 rồi quay lại Buồng số 4! Tuyệt đối không rẽ vào Buồng 1 hay Buồng 3!",
            "resultTextNoItem": "Vừa cúi sát nhìn vệt bụi tím kỳ dị trên thảm, không gian quanh bạn như bị bẻ cong làm đầu quay cuồng (-22 Lý trí)! Dù vậy bạn vẫn thấy vệt bụi muội tím chạy nối thẳng giữa Buồng số 2 và Buồng số 4!",
            "unlockClues": [
              "c3_purple_soot"
            ],
            "unlockItems": [
              "c3_soot_sample"
            ]
          },
          {
            "id": "c3_corr_doorlock",
            "label": "Kiểm tra khóa nối toa trước & toa sau",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Cả hai cửa nối sang toa khác đều khóa chắc chắn bằng chìa sắt lớn của Trưởng toa, không hề có dấu cạy. Hung thủ 100% là một trong những người ở ngay trong Toa A.",
            "unlockClues": [
              "c3_locked_car"
            ],
            "unlockItems": []
          }
        ]
      },
      "luggage": {
        "id": "luggage",
        "name": "Khoang Hành Lý Toa A",
        "subtitle": "Kệ đồ chung của hành khách",
        "desc": "Khoang nhỏ cuối toa chứa rương đồ cồng kềnh của 3 hành khách (Buồng 1, 3, 4). Một mùi lạnh kỳ lạ thoang thoảng từ chiếc rương khắc thánh giá giả.",
        "spots": [
          {
            "id": "c3_lug_finch",
            "label": "Kiểm tra rương trà của Ngài Alistair Finch (Buồng 1)",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Dưới lớp lá trà nhập khẩu có giấu một hộp nhỏ chứa thuốc phiện tinh chế chưa khai thuế — đúng là buôn lậu vặt, nhưng không có dấu muội tím hay bất cứ thứ gì liên quan đến vụ án mạng.",
            "unlockClues": [
              "c3_finch_smuggle"
            ],
            "unlockItems": [
              "c3_opium_tin"
            ]
          },
          {
            "id": "c3_lug_owen",
            "label": "Kiểm tra hộp đựng kinh thánh trong rương Giáo sư Owen (Buồng 4)",
            "costTime": 1,
            "costSanity": 12,
            "resultText": "Bên trong cuốn kinh thánh khoét rỗng là một chiếc Đèn Lồng đồng kỳ dị mặt kính còn hơi ấm và phủ đầy muội tím y hệt trên thảm hành lang! Kèm theo mảnh ghi chú: \"Đèn Bóng Khuất — bẻ cong ánh sáng 3 phút trong bán kính 3m\". Sờ vào vành đèn khiến đầu bạn lạnh buốt (-12 Lý trí).",
            "unlockClues": [
              "c3_shadow_lantern"
            ],
            "unlockItems": [
              "c3_lantern"
            ]
          }
        ]
      }
    },
    "suspects": {
      "thomas": {
        "id": "thomas",
        "name": "Trưởng toa Thomas Pike (50 tuổi)",
        "role": "Nhân viên đường sắt trực Toa A",
        "initialDesc": "Ông Thomas mồ hôi nhễ nhại, cầm chùm chìa khóa sắt rung lắc vì hoảng sợ.",
        "questions": [
          {
            "id": "c3_tho_q1",
            "label": "Hỏi về những gì ông thấy lúc tàu chạy trong hầm (23:00–23:40)",
            "answer": "\"Tôi ngồi ghế cuối hành lang không rời mắt một giây! Không ai bước ra khỏi buồng cả! Chỉ có lúc 23:15 hành lang bỗng có một khoảng không khí nhòe đi kỳ lạ kèm luồng gió lạnh suốt vài phút, tôi tưởng khói than tàu lọt vào nên dụi mắt!\""
          },
          {
            "id": "c3_tho_q2",
            "label": "Hỏi ai đã nói chuyện với ông trước khi tàu vào hầm",
            "answer": "\"Lúc 22:50 Giáo sư Owen ở Buồng 4 có ra hỏi tôi giờ tàu vào đường hầm và bắt chuyện khá lâu để hỏi cách tôi gõ cửa gọi hành khách.\""
          }
        ],
        "evidenceResponses": {
          "c3_lantern": {
            "text": "Thomas trợn tròn mắt: \"Trời đất! Nếu thứ đèn này bẻ cong ánh sáng làm hành lang nhòe đi trong 3 phút, thì lúc 23:15 chính hung thủ đã bước ngang qua ngay trước mũi tôi mà tôi không nhìn thấy! Còn chuyện giả nhịp gõ cửa của tôi nữa — hèn chi Giáo sư Owen hỏi kỹ thế!\"",
            "unlockClues": [
              "c3_thomas_confirm"
            ]
          },
          "c3_soot_sample": {
            "text": "\"Thứ muội tím lạnh buốt này tuyệt đối không phải muội than đầu máy tàu hỏa!\""
          }
        }
      },
      "finch": {
        "id": "finch",
        "name": "Ngài Alistair Finch (46 tuổi)",
        "role": "Thương nhân buôn trà (Buồng 1)",
        "initialDesc": "Ông Finch bồn chồn xoay chiếc gậy ba toong, tránh né ánh mắt của bạn.",
        "questions": [
          {
            "id": "c3_fin_q1",
            "label": "Hỏi về quan hệ với Thanh tra Marcus Bell",
            "answer": "\"Chẳng có gì tốt đẹp! Lão ta hay gây khó dễ với tàu hàng trà của tôi ở Cảng Bạc, nhưng tôi ở yên trong Buồng 1 suốt đêm!\""
          }
        ],
        "evidenceResponses": {
          "c3_opium_tin": {
            "text": "Finch tái mét: \"Xin thanh tra nói nhỏ thôi! Đúng là tôi lén mang ít thuốc phiện trốn thuế nên sợ Marcus kiểm tra, nhưng tôi thề sống chết tôi không hề giết người! Lúc 23:15 tôi nghe tiếng ai đó gõ cửa buồng 2 đúng kiểu gõ 3 nhịp của Trưởng toa!\"",
            "unlockClues": [
              "c3_knock_trick"
            ]
          }
        }
      },
      "elena": {
        "id": "elena",
        "name": "Elena Ward (28 tuổi)",
        "role": "Ký giả điều tra (Buồng 3)",
        "initialDesc": "Elena ôm chặt chiếc máy ảnh hộp nhỏ trước ngực, vẻ mặt cảnh giác sắc sảo.",
        "questions": [
          {
            "id": "c3_ele_q1",
            "label": "Hỏi lý do cô ngồi cạnh toa Thanh tra Marcus",
            "answer": "\"Tôi đang điều tra đường dây buôn lậu cổ vật qua Cảng Bạc. Ở toa ăn tối lúc 22:30 tôi có lén chụp ảnh một trang tài liệu Marcus để hở trên bàn, thấy nhắc đến một kẻ bí danh O.C. thuộc nhánh cực đoan Hội Quan Sát Hoàng Hôn.\""
          }
        ],
        "evidenceResponses": {
          "c3_seizure_receipt": {
            "text": "Elena reo khẽ: \"Đúng rồi! O.C. chính là Owen Crest — tên tự xưng Giáo sư khảo cổ ở Buồng 4! Tôi từng thấy ảnh hắn ở kho cảng tuần trước khi giám sát lô dị vật nhập lậu!\"",
            "unlockClues": [
              "c3_elena_id_owen"
            ]
          },
          "c3_lantern": {
            "text": "\"Đèn Lồng Bóng Khuất! Trong hồ sơ tôi điều tra, đó là dị vật đắt giá nhất mà nhánh Cảng Bạc của Hội dùng để vượt trạm kiểm soát ban đêm!\""
          }
        }
      },
      "owen": {
        "id": "owen",
        "name": "Giáo sư Owen Crest (41 tuổi)",
        "role": "Tự xưng Nhà khảo cổ (Buồng 4)",
        "initialDesc": "Owen đeo kính tròn gọng mảnh, mặc áo khoác kiểu tu sĩ khảo cổ, giọng nói trầm ấm lịch thiệp.",
        "questions": [
          {
            "id": "c3_owe_q1",
            "label": "Hỏi về lịch trình của ông trong đường hầm",
            "answer": "\"Tôi đọc kinh và ngủ trong Buồng 4 từ 23:00. Hành lang sáng đèn có Trưởng toa canh gác, làm sao ai ở Buồng 4 lại sang Buồng 2 được?\""
          },
          {
            "id": "c3_owe_q2",
            "label": "Hỏi về công việc khảo cổ tại Cảng Bạc",
            "answer": "\"Tôi chỉ thu thập mấy mảnh gốm vỡ bình thường cho bảo tàng địa phương thôi, không quen biết Thanh tra Marcus.\""
          }
        ],
        "evidenceResponses": {
          "c3_seizure_receipt": {
            "text": "Owen nhún vai điềm nhiên: \"Chữ viết tắt O.C. thì có hàng trăm người, liên quan gì tới tôi? Hơn nữa tôi không thể đi xuyên qua tầm mắt Trưởng toa được!\""
          },
          "c3_soot_sample": {
            "text": "Ánh mắt Owen lạnh đi một thoáng: \"Bụi màu tím trên thảm à? Chắc bụi phấn của hành khách nào đó thôi.\""
          },
          "c3_lantern": {
            "text": "Owen mất hẳn vẻ đạo mạo, bàn tay giật mạnh vào vạt áo: \"Ngươi... dám lục hộp kinh thánh của ta?! Quả nhiên là hạng thám tử phiền phức... Nhưng cho dù ta có chiếc đèn đó, dao găm đâu? Ngươi làm sao chứng minh được ta đã đâm hắn?!\"",
            "unlockClues": [
              "c3_owen_cornered"
            ]
          },
          "c3_window_dispose": {
            "text": "Owen nghiến răng: \"Vệt máu ở khe cửa sổ 10cm... Chết tiệt, vội quá nên lưỡi dao quẹt trúng khung gỗ sao!\""
          }
        }
      }
    },
    "clues": {
      "c3_window_dispose": {
        "tag": "Vật lý",
        "title": "Mở cửa cho người quen & Phi tang qua khe 10cm",
        "desc": "Không có dấu cạy cửa; bệ cửa sổ hé 10cm dính vệt máu mảnh từ lúc ném dao xuống sông."
      },
      "c3_stolen_list": {
        "tag": "Động cơ",
        "title": "Danh sách kho dị vật bị mất & Biên bản \"O.C.\"",
        "desc": "Hồ sơ mật trong vali hai đáy bị lấy mất; biên bản tịch thu ghi tên kẻ buôn lậu O.C."
      },
      "c3_purple_soot": {
        "tag": "Huyền bí",
        "title": "Vệt muội tím nối thẳng Buồng 4 ↔ Buồng 2",
        "desc": "Dấu muội tím từ dị vật chỉ xuất hiện giữa Buồng 4 (Owen) và Buồng 2 (nạn nhân)."
      },
      "c3_locked_car": {
        "tag": "Vật lý",
        "title": "Hai đầu Toa A khóa kín",
        "desc": "Hung thủ chắc chắn là một trong những người ở Toa A."
      },
      "c3_finch_smuggle": {
        "tag": "Nhiễu",
        "title": "Hộp thuốc phiện nhỏ của Finch",
        "desc": "Finch chỉ buôn lậu nhỏ sợ bị phạt thuế, không liên quan án mạng."
      },
      "c3_shadow_lantern": {
        "tag": "Huyền bí",
        "title": "Đèn Lồng Bóng Khuất trong rương Owen",
        "desc": "Bẻ cong ánh sáng 3 phút để đi vô hình qua hành lang sáng, để lại muội tím lạnh."
      },
      "c3_thomas_confirm": {
        "tag": "Thời gian",
        "title": "Hành lang nhòe lúc 23:15 & Owen hỏi nhịp gõ",
        "desc": "Thomas xác nhận thấy hành lang nhòe lạnh lúc 23:15; Owen từng hỏi cách gõ cửa."
      },
      "c3_knock_trick": {
        "tag": "Lời khai",
        "title": "Tiếng gõ 3 nhịp giả Trưởng toa lúc 23:15",
        "desc": "Finch nghe tiếng gõ 3 nhịp vào Buồng 2 khiến Marcus tin tưởng mở cửa."
      },
      "c3_elena_id_owen": {
        "tag": "Động cơ",
        "title": "Elena xác nhận O.C. là Owen Crest",
        "desc": "Owen là đặc vụ buôn lậu dị vật của nhánh cực đoan Hội Quan Sát Hoàng Hôn ở Cảng Bạc."
      },
      "c3_owen_cornered": {
        "tag": "Lời khai",
        "title": "Owen lộ mặt khi thấy Đèn Lồng Bóng Khuất",
        "desc": "Owen không thể chối bỏ quyền sở hữu dị vật tàng hình."
      },
      "c3_secret_thomas": {
        "tag": "Bí mật sâu thẳm",
        "title": "Bí mật Thomas: Vầng sáng tím sát khe cửa Buồng 4",
        "desc": "Ông Thomas bật khóc khai mình chợp mắt 15 giây trước 23:15; khi bừng tỉnh thấy rõ vầng sáng tím lịm tắt ngay khe cửa Buồng 4 nhưng sợ mất việc nên giấu kín."
      },
      "c3_secret_finch": {
        "tag": "Bí mật sâu thẳm",
        "title": "Bí mật Finch: Thấy Owen dò hỏi giờ vào hầm ở toa ăn",
        "desc": "Ngài Finch run rẩy tiết lộ tối qua ở toa ăn ông thấy Giáo sư Owen bám sát Trưởng toa dò hỏi kỹ giờ tàu vào đường hầm và quy ước gõ cửa."
      },
      "c3_secret_elena": {
        "tag": "Bí mật sâu thẳm",
        "title": "Bí mật Elena: Anh trai mất tích vì nhánh O.C.",
        "desc": "Elena hạ vỏ bọc ký giả, thú nhận anh trai cô mất tích trong vụ buôn lậu dị vật Cảng Bạc do O.C. (Owen Crest) cầm đầu — cô lên tàu để truy tận gốc kẻ thủ ác."
      },
      "c3_secret_owen": {
        "tag": "Bí mật sâu thẳm",
        "title": "Bí mật Owen: Bảo vệ tế đàn ngầm Cảng Bạc",
        "desc": "Owen vứt bỏ vỏ bọc học giả: danh sách trong vali Marcus ghi tên toàn bộ tế đàn ngầm của nhánh cực đoan nên hắn dùng Đèn Lồng Bóng Khuất ra tay đoạt lại."
      }
    },
    "items": {
      "c3_brass_lens": {
        "name": "Kính đồng thau lọc quang",
        "desc": "Giúp soi muội tím dị vật mà không bị tổn thương Lý trí."
      },
      "c3_seizure_receipt": {
        "name": "Biên bản tịch thu \"O.C.\"",
        "desc": "Ghi tên kẻ giao hàng lậu O.C. ở Cảng Bạc."
      },
      "c3_soot_sample": {
        "name": "Mẫu muội tím hành lang",
        "desc": "Thu từ vệt nối giữa Buồng 4 và Buồng 2."
      },
      "c3_opium_tin": {
        "name": "Hộp thuốc phiện nhỏ",
        "desc": "Tìm thấy trong rương trà của Ngài Finch."
      },
      "c3_lantern": {
        "name": "Đèn Lồng Bóng Khuất",
        "desc": "Giấu trong cuốn kinh thánh khoét rỗng của Owen."
      }
    },
    "hints": [
      {
        "missingClue": "c3_stolen_list",
        "text": "Hãy khám chiếc vali hai đáy trong Buồng số 2 để lấy Kính lọc quang và manh mối kẻ buôn lậu."
      },
      {
        "missingClue": "c3_purple_soot",
        "text": "Dùng Kính đồng thau lọc quang soi thảm đỏ dọc Hành Lang Toa A để tìm vết đi của hung thủ."
      },
      {
        "missingClue": "c3_shadow_lantern",
        "text": "Vào Khoang Hành Lý kiểm tra kỹ rương đồ của Giáo sư Owen (Buồng 4)."
      },
      {
        "missingClue": "c3_elena_id_owen",
        "text": "Đem Biên bản tịch thu \"O.C.\" đối chất với Ký giả Elena và đem Đèn Lồng đối chất với Trưởng toa Thomas!"
      }
    ],
    "accusation": {
      "culprits": [
        {
          "value": "finch",
          "label": "Ngài Alistair Finch (Thương nhân buôn trà)"
        },
        {
          "value": "elena",
          "label": "Elena Ward (Ký giả điều tra)"
        },
        {
          "value": "thomas",
          "label": "Trưởng toa Thomas Pike"
        },
        {
          "value": "owen",
          "label": "Giáo sư Owen Crest (Buồng 4)"
        }
      ],
      "mechanisms": [
        {
          "value": "roof_climb",
          "label": "Trèo lên nóc tàu giữa hầm rồi chui qua cửa sổ Buồng 2"
        },
        {
          "value": "lantern_knock",
          "label": "Dùng Đèn Lồng Bóng Khuất đi vô hình dọc hành lang lúc 23:15, giả nhịp gõ cửa Trưởng toa để đâm rồi ném dao qua khe 10cm"
        },
        {
          "value": "thomas_key",
          "label": "Mở cửa nối toa cho sát thủ từ Toa B lẻn sang lúc tàu dừng"
        }
      ],
      "motives": [
        {
          "value": "opium",
          "label": "Che giấu hộp thuốc phiện buôn lậu trong rương trà"
        },
        {
          "value": "news",
          "label": "Cướp tài liệu độc quyền để đăng báo phanh phui cảng biển"
        },
        {
          "value": "smuggle_list",
          "label": "Cướp lại Danh sách kho dị vật Cảng Bạc mà Marcus vừa tịch thu (Biên bản O.C. + Muội tím + Đèn Lồng)"
        }
      ],
      "answer": {
        "culprit": "owen",
        "mechanism": "lantern_knock",
        "motive": "smuggle_list"
      },
      "answerLabels": {
        "culprit": "Giáo sư Owen Crest",
        "mechanism": "Dùng Đèn Lồng Bóng Khuất đi vô hình lúc 23:15, giả nhịp gõ Trưởng toa rồi phi tang dao qua khe 10cm",
        "motive": "Cướp lại Danh sách kho dị vật Cảng Bạc bị tịch thu"
      },
      "truthParagraphs": [
        "1. Owen Crest (bí danh O.C.) là đặc vụ buôn lậu cổ vật của nhánh cực đoan Hội Quan Sát Hoàng Hôn tại Cảng Bạc. Thanh tra Marcus Bell vừa tịch thu được bản danh sách các kho bí mật của hắn.",
        "2. Trước khi tàu vào hầm, Owen cố ý hỏi Trưởng toa Thomas giờ vào hầm và cách gõ cửa 3 nhịp gọi khách.",
        "3. Đúng 23:15 trong hầm, Owen bật Đèn Lồng Bóng Khuất (bẻ cong ánh sáng 3 phút) đi dọc hành lang sáng trước mắt Thomas (làm không khí nhòe lạnh và rơi muội tím từ Buồng 4 sang Buồng 2).",
        "4. Hắn gõ 3 nhịp khiến Marcus mở cửa, ra tay đoạt lại danh sách mật, ném dao găm qua khe cửa sổ 10cm xuống sông rồi quay về Buồng 4 trước khi ánh sáng bình thường trở lại."
      ]
    }
  },
  {
    "id": "case04",
    "code": "Vụ Án #04",
    "date": "07/01/1890",
    "title": "Nghi Lễ Bị Đánh Tráo Tại Tháp Thiên Văn Cổ",
    "difficultyLabel": "★★★★☆ Khó",
    "teaser": "Đêm Nguyệt Thực Toàn Phần, nhà thiên văn trưởng rơi từ mái vòm xuống sân đá kèm \"thư tuyệt mệnh\" trong túi áo. Một vụ tự sát hoàn hảo hay cái bẫy ánh sáng?",
    "brief": "<strong>00:15 đêm Nguyệt Thực Toàn Phần 07/01/1890.</strong> Giáo sư thiên văn <strong>Leonard Ash</strong> rơi từ ban công Tháp Kính Viễn Vọng tử vong. Trong túi áo có thư tuyệt mệnh, cửa mái vòm khóa bằng mật mã thiên văn chỉ vài người biết. Hãy tìm ra <strong>Hung thủ</strong>, <strong>Cơ chế đánh tráo thị kính</strong> và <strong>Động cơ</strong>.",
    "startLog": "00:40 — Ánh trăng đỏ vừa rút khỏi Đồi Gió Bắc. Cảnh sát định khép hồ sơ là tự sát, nhưng bạn có 20 lượt để lật tẩy sự thật.",
    "maxTime": 20,
    "maxSanity": 100,
    "defaultLocation": "dome",
    "sanityFailTip": "Hãy tìm Tấm kính lọc ám khói ở Phòng Bản Đồ Sao trước khi nhìn qua ống kính viễn vọng hoặc chạm vào mảnh thủy tinh đỏ.",
    "locations": {
      "dome": {
        "id": "dome",
        "name": "Mái Vòm Kính Viễn Vọng",
        "subtitle": "Tầng thượng — Nơi nạn nhân rơi xuống",
        "desc": "Mái vòm thép mở toang hướng về bầu trời đêm lạnh giá. Ống kính viễn vọng khổng lồ vẫn chĩa đúng tọa độ trăng vừa khuất. Một đoạn lan can gỗ phía Đông đã gãy rời rơi xuống sân cùng nạn nhân.",
        "spots": [
          {
            "id": "c4_dome_railing",
            "label": "Kiểm tra vết gãy lan can gỗ phía Đông",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Nhìn kỹ mặt cắt đoạn gỗ gãy: 3/4 bề dày thanh gỗ đã bị cưa gọn bằng cưa tay mảnh từ trước rồi bôi sáp nâu che lại! Chỉ cần ai đó bước tựa nhẹ vào là lan can sập ngay — tuyệt đối không phải gãy ngẫu nhiên hay tự trèo qua!",
            "unlockClues": [
              "c4_sawed_railing"
            ],
            "unlockItems": []
          },
          {
            "id": "c4_dome_telescope",
            "label": "Kiểm tra rãnh xoay thị kính của kính viễn vọng",
            "costTime": 1,
            "costSanity": 28,
            "reducedSanityWithItem": {
              "itemId": "c4_smoked_glass",
              "newCost": 5
            },
            "resultTextWithItem": "Nhìn qua Tấm kính lọc ám khói, bạn chỉ nhói mắt nhẹ (-5 Lý trí) và gắp ra từ rãnh xoay một mảnh thủy tinh đỏ thẫm vừa bị sứt! Khi ánh trăng nguyệt thực lọt qua loại thấu kính dị vật này, người ngắm sẽ bị ảo giác thấy khoảng không ngoài ban công biến thành bậc thang ánh sáng!",
            "resultTextNoItem": "Vừa ghé mắt soi rãnh xoay thị kính, dư quang đỏ thẫm từ một mảnh kính sứt còn kẹt bên trong bùng lên khiến bạn thấy mặt sàn chao đảo như muốn bước ra khỏi ban công (-28 Lý trí)! Bạn vội lùi lại và gắp được mảnh thủy tinh đỏ dị thường ấy!",
            "unlockClues": [
              "c4_red_lens_shard"
            ],
            "unlockItems": [
              "c4_red_shard"
            ]
          },
          {
            "id": "c4_dome_body_note",
            "label": "Đọc kỹ \"thư tuyệt mệnh\" lấy từ túi áo Leonard",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Tờ giấy ghi: \"Bầu trời đêm nay thật quá trống rỗng, tôi không còn sức bước tiếp nữa...\" — nhưng mép trên tờ giấy bị xé nham nhở kiểu xé từ sổ dày, còn mực viết là loại mực xanh sắt cũ đã ngả màu nâu, không phải mực đen mới trên bàn Leonard!",
            "unlockClues": [
              "c4_fake_suicide_note"
            ],
            "unlockItems": [
              "c4_suicide_note"
            ]
          }
        ]
      },
      "maproom": {
        "id": "maproom",
        "name": "Phòng Bản Đồ Sao (Tầng 2)",
        "subtitle": "Văn phòng nghiên cứu & sổ trực",
        "desc": "Tường treo đầy bản đồ chòm sao cổ. Bàn làm việc của Giáo sư Leonard còn mở quyển sổ tính tọa độ nguyệt thực và hộp dụng cụ quan sát.",
        "spots": [
          {
            "id": "c4_map_drawer",
            "label": "Mở hộp dụng cụ & tủ nhật ký cũ năm 1887",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Trong hộp dụng cụ có Tấm kính lọc ám khói bảo vệ mắt trước ánh sáng dị thường. Ở kệ tủ sau, cuốn nhật ký năm 1887 của Leonard bị xé mất đúng 1 trang — mép răng cưa khớp 100% với tờ \"thư tuyệt mệnh\" (vốn là đoạn ghi chép cảm xúc cũ từ 3 năm trước)!",
            "unlockClues": [
              "c4_torn_journal_1887"
            ],
            "unlockItems": [
              "c4_smoked_glass",
              "c4_journal_1887"
            ]
          },
          {
            "id": "c4_map_coords",
            "label": "Xem bản tính tọa độ viết dở trên bàn Leonard",
            "costTime": 1,
            "costSanity": 10,
            "resultText": "Leonard ghi chú đỏ rực bên lề bản đồ sao: \"Tọa độ S.V. ép ta theo dõi lúc 00:12 không có sao chổi nào — đó là tọa độ vết nứt dị giới dùng cho nghi lễ Hội Quan Sát Hoàng Hôn! Sáng 08/01 phải nộp báo cáo lên Viện Hàn Lâm!\" Nhìn chòm sao méo mó vẽ kèm làm đầu bạn nhức nhẹ (-10 Lý trí).",
            "unlockClues": [
              "c4_rift_coords"
            ],
            "unlockItems": [
              "c4_star_chart"
            ]
          }
        ]
      },
      "courtyard": {
        "id": "courtyard",
        "name": "Sảnh Tầng Trệt & Kho Cũ",
        "subtitle": "Nơi giữ chìa khóa & lối lên tháp",
        "desc": "Cầu thang xoắn ốc dẫn lên tầng 2 và Mái Vòm. Lão gác tháp Gideon trực ngay chân cầu thang; gần đó là chiếc cặp da sang trọng của nhà tài trợ.",
        "spots": [
          {
            "id": "c4_court_log",
            "label": "Kiểm tra danh sách người biết mật mã Mái Vòm",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Mật mã vòng xoay thiên văn mở cửa Mái Vòm chỉ có 3 người biết: (1) Giáo sư Leonard, (2) Phó GĐ Miriam Cole, và (3) Bá tước Sebastian Vane (nhà tài trợ tự tay đặt mua và lắp đặt ống kính từ Đức).",
            "unlockClues": [
              "c4_password_list"
            ],
            "unlockItems": []
          },
          {
            "id": "c4_court_bag",
            "label": "Quan sát chiếc cặp da của Bá tước Sebastian ở ghế chờ",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Trong ngăn ngoài hé mở của chiếc cặp da có một chiếc hộp nhung hình tròn rỗng vừa đúng kích cỡ thị kính viễn vọng, bên trong còn vương chút bột thủy tinh đỏ và một chiếc cưa dây bỏ túi dính vụn gỗ nâu!",
            "unlockClues": [
              "c4_velvet_case"
            ],
            "unlockItems": [
              "c4_velvet_box"
            ]
          }
        ]
      }
    },
    "suspects": {
      "miriam": {
        "id": "miriam",
        "name": "Tiến sĩ Miriam Cole (36 tuổi)",
        "role": "Phó Giám đốc Đài Thiên Văn",
        "initialDesc": "Miriam khoác áo choàng len, vẻ mặt sốc nặng nhưng vẫn giữ tư duy khoa học sắc bén.",
        "questions": [
          {
            "id": "c4_mir_q1",
            "label": "Hỏi về lịch trình của cô từ 23:40 đến 00:25",
            "answer": "\"Tôi ở Phòng Bản Đồ Sao tính số liệu. Lúc 00:05 tôi định ra hành lang pha cà phê thì cửa phòng bị ai đó chèn chốt từ bên ngoài suốt 3 phút! Đến 00:15 tôi nghe tiếng hét dưới sân mới chạy xuống.\""
          },
          {
            "id": "c4_mir_q2",
            "label": "Hỏi về tin đồn cô mâu thuẫn với Leonard",
            "answer": "\"Chúng tôi chỉ tranh cãi chuyện có nên nhận tiếp tiền tài trợ của Bá tước Sebastian không. Thầy Leonard nghi ngờ động cơ của ông ta!\""
          }
        ],
        "evidenceResponses": {
          "c4_red_shard": {
            "text": "Miriam soi mảnh thủy tinh đỏ rồi kinh ngạc: \"Đây không phải kính quang học của đài thiên văn! Chiều qua tôi thấy Bá tước Sebastian mang theo một hộp nhung tròn lên Mái Vòm bảo là kiểm tra độ khớp thị kính — nhưng tới 00:20 khi mọi người chạy xuống sân, ông ta lại là người duy nhất chạy ngược lên Mái Vòm trước!\"",
            "unlockClues": [
              "c4_miriam_saw_sebastian"
            ]
          },
          "c4_star_chart": {
            "text": "\"Thì ra đây là lý do thầy Leonard thức trắng ba đêm liền! Thầy ấy định tố cáo Bá tước Sebastian lợi dụng đài thiên văn làm nghi lễ dị giới!\""
          }
        }
      },
      "felix": {
        "id": "felix",
        "name": "Felix Grant (23 tuổi)",
        "role": "Nghiên cứu sinh thiên văn",
        "initialDesc": "Felix ôm cuốn sổ tay run rẩy, mắt tránh nhìn thẳng.",
        "questions": [
          {
            "id": "c4_fel_q1",
            "label": "Hỏi về việc anh bị Giáo sư mắng tối nay",
            "answer": "\"Đúng là tôi làm lệch trục kính phụ nên bị thầy mắng nặng. Lúc 23:50 tôi lén lên tầng 2 sửa lại bảng số liệu vì sợ bị đuổi học — nhưng tôi KHÔNG biết mật mã mở cửa Mái Vòm!\""
          }
        ],
        "evidenceResponses": {
          "c4_journal_1887": {
            "text": "Felix lật xem rồi nhớ ra: \"Lúc 23:50 tôi ở hành lang tầng 2 có thấy Bá tước Sebastian bước ra từ Phòng Bản Đồ Sao, tay cầm một tờ giấy cũ gấp gọn rồi đi thẳng lên cầu thang Mái Vòm!\"",
            "unlockClues": [
              "c4_felix_witness"
            ]
          }
        }
      },
      "gideon": {
        "id": "gideon",
        "name": "Lão gác tháp Gideon (64 tuổi)",
        "role": "Người trông coi tháp 30 năm",
        "initialDesc": "Lão Gideon cầm đèn bão, lẩm bẩm về lời nguyền trăng máu.",
        "questions": [
          {
            "id": "c4_gid_q1",
            "label": "Hỏi lão thấy gì từ sân lúc Nguyệt thực cực đại",
            "answer": "\"Đúng 00:12 trăng hóa đỏ rực, tôi ngước lên Mái Vòm thấy một luồng sáng đỏ lóe kỳ quái từ đầu kính viễn vọng! Ba phút sau thì Giáo sư Leonard lảo đảo bước thẳng ra phía lan can phía Đông như người mộng du rồi rơi xuống!\""
          }
        ],
        "evidenceResponses": {
          "c4_red_shard": {
            "text": "Lão Gideon rùng mình: \"Đúng thứ ánh sáng đỏ quỷ quái đó! Giáo sư hoàn toàn không phải tự nhảy, ông ấy giơ tay bước đi như thể thấy một cây cầu trước mặt vậy!\"",
            "unlockClues": [
              "c4_gideon_sleepwalk"
            ]
          }
        }
      },
      "sebastian": {
        "id": "sebastian",
        "name": "Bá tước Sebastian Vane (44 tuổi)",
        "role": "Nhà tài trợ chính của Đài Thiên Văn",
        "initialDesc": "Bá tước Sebastian mặc lễ phục nhung đen sang trọng, thái độ cao ngạo và điềm tĩnh.",
        "questions": [
          {
            "id": "c4_seb_q1",
            "label": "Hỏi vị trí của ông lúc 00:15 khi Leonard rơi xuống",
            "answer": "\"Tôi đứng ngoài sân đá ngắm Nguyệt thực cùng lão gác tháp Gideon từ 00:05 đến 00:15! Làm sao tôi có thể đẩy Leonard từ trên tầng thượng được? Rõ ràng ông ta trầm cảm tự sát!\""
          },
          {
            "id": "c4_seb_q2",
            "label": "Hỏi về tọa độ ông yêu cầu đài thiên văn quan sát",
            "answer": "\"Chuyện thiên văn học tôi mù tịt, tôi chỉ tài trợ cho khoa học tiến bộ thôi.\""
          }
        ],
        "evidenceResponses": {
          "c4_suicide_note": {
            "text": "Sebastian mỉm cười lạnh: \"Thư tuyệt mệnh viết bằng chính nét chữ của Leonard còn gì để bàn cãi?\""
          },
          "c4_journal_1887": {
            "text": "Nụ cười trên môi Sebastian cứng đờ: \"Trang nhật ký năm 1887 bị xé khớp mép sao?! Đừng vu khống, ai mà chẳng vào được Phòng Bản Đồ Sao!\""
          },
          "c4_velvet_box": {
            "text": "Sắc mặt Sebastian tối sầm, hắn nắm chặt cổ tay áo: \"Bột thủy tinh đỏ và cưa dây trong cặp của ta?! Ngươi... dám xâm phạm đồ của quý tộc sao?! Kể cả thế, lúc 00:15 ta đang đứng dưới sân với lão Gideon, ta đâu có chạm tay vào lão ta!\"",
            "unlockClues": [
              "c4_sebastian_rattled"
            ]
          },
          "c4_red_shard": {
            "text": "Sebastian biến sắc hoàn toàn: \"Mảnh Thấu Kính Trăng Đỏ bị sứt lúc ta vội tháo ra lúc 00:20 sao?! Chết tiệt... một vụ tự sát hoàn hảo thế mà...\"",
            "unlockClues": [
              "c4_sebastian_broken"
            ]
          }
        }
      }
    },
    "clues": {
      "c4_sawed_railing": {
        "tag": "Vật lý",
        "title": "Lan can phía Đông bị cưa ngầm 3/4",
        "desc": "Thanh gỗ bị cưa gọn trước rồi bôi sáp che lại để sập ngay khi tựa vào."
      },
      "c4_red_lens_shard": {
        "tag": "Huyền bí",
        "title": "Mảnh \"Thấu Kính Trăng Đỏ\" kẹt ở rãnh ống kính",
        "desc": "Ánh nguyệt thực qua thấu kính gây ảo giác mộng du trong 5 phút, khiến nạn nhân tưởng khoảng không là bậc thang."
      },
      "c4_fake_suicide_note": {
        "tag": "Vật lý",
        "title": "Thư tuyệt mệnh viết bằng mực cũ & xé từ sổ",
        "desc": "Mép trên bị xé nham nhở, mực xanh sắt ngả nâu không khớp với mực đen trên bàn."
      },
      "c4_torn_journal_1887": {
        "tag": "Vật lý",
        "title": "Nhật ký năm 1887 khớp mép xé thư tuyệt mệnh",
        "desc": "Bức thư tuyệt mệnh thực chất là trang nhật ký cũ 3 năm trước bị xé nhét vào túi áo Leonard."
      },
      "c4_rift_coords": {
        "tag": "Động cơ",
        "title": "Bản đồ tọa độ vết nứt dị giới \"S.V.\"",
        "desc": "Leonard phát hiện Sebastian lợi dụng đài thiên văn định vị nghi lễ Hội và định báo Viện Hàn Lâm."
      },
      "c4_password_list": {
        "tag": "Thời gian",
        "title": "Chỉ 3 người biết mật mã Mái Vòm",
        "desc": "Leonard, Miriam Cole và Bá tước Sebastian Vane."
      },
      "c4_velvet_case": {
        "tag": "Vật lý",
        "title": "Hộp nhung bụi kính đỏ & Cưa dây trong cặp Sebastian",
        "desc": "Bằng chứng trực tiếp Sebastian giữ Thấu Kính Trăng Đỏ và cưa ngầm lan can."
      },
      "c4_miriam_saw_sebastian": {
        "tag": "Thời gian",
        "title": "Sebastian chạy ngược lên Mái Vòm lúc 00:20",
        "desc": "Hắn lên tháo Thấu Kính Trăng Đỏ tráo lại kính thường nhưng làm sứt 1 mảnh."
      },
      "c4_felix_witness": {
        "tag": "Lời khai",
        "title": "Felix thấy Sebastian lấy giấy từ Phòng Bản Đồ lúc 23:50",
        "desc": "Khớp hoàn toàn với thời điểm xé trang nhật ký 1887."
      },
      "c4_gideon_sleepwalk": {
        "tag": "Huyền bí",
        "title": "Luồng sáng đỏ lúc 00:12 & Leonard bước như mộng du",
        "desc": "Xác nhận Leonard rơi do ảo giác của Thấu Kính Trăng Đỏ."
      },
      "c4_sebastian_rattled": {
        "tag": "Lời khai",
        "title": "Sebastian hoảng loạn trước hộp nhung & cưa dây",
        "desc": "Bá tước không thể giải thích dụng cụ gây án trong cặp."
      },
      "c4_sebastian_broken": {
        "tag": "Lời khai",
        "title": "Sebastian lỡ miệng thừa nhận tháo kính lúc 00:20",
        "desc": "Mảnh kính sứt khóa chặt toàn bộ tội ác."
      },
      "c4_secret_felix": {
        "tag": "Bí mật sâu thẳm",
        "title": "Bí mật Felix: Nghe Sebastian đọc mật mã Mái Vòm",
        "desc": "Felix bật khóc thú nhận lúc 23:50 còn nghe Sebastian lẩm bẩm mã vòng xoay Mái Vòm bằng tiếng Đức nhưng sợ thế lực Bá tước bịt miệng nên giấu."
      },
      "c4_secret_gideon": {
        "tag": "Bí mật sâu thẳm",
        "title": "Bí mật Gideon: Nhận 20 bảng để bỏ qua kiểm tra lan can",
        "desc": "Lão Gideon quỳ xuống thú nhận chiều hôm đó Bá tước Sebastian dúi cho lão 20 bảng dặn tối nay đừng lên Mái Vòm kiểm tra lan can."
      },
      "c4_secret_miriam": {
        "tag": "Bí mật sâu thẳm",
        "title": "Bí mật Miriam: Lời dặn sinh tử của thầy Leonard",
        "desc": "Miriam rơi nước mắt thú nhận thầy Leonard đã gửi cô bản sao tọa độ vết nứt dị giới và dặn nếu thầy gặp chuyện đêm Nguyệt Thực hãy nghi ngờ Sebastian đầu tiên."
      },
      "c4_secret_sebastian": {
        "tag": "Bí mật sâu thẳm",
        "title": "Bí mật Sebastian: Nghi lễ trăm năm mở cổng dị giới",
        "desc": "Bá tước Sebastian gầm lên mất sạch phong thái quý tộc: hắn không thể để Leonard phá hỏng nghi lễ Nguyệt Thực trăm năm của Hội nên tự tay dựng bẫy tự sát."
      }
    },
    "items": {
      "c4_smoked_glass": {
        "name": "Tấm kính lọc ám khói",
        "desc": "Bảo vệ Lý trí khi kiểm tra ống kính viễn vọng."
      },
      "c4_red_shard": {
        "name": "Mảnh thủy tinh Trăng Đỏ",
        "desc": "Gắp từ rãnh xoay thị kính viễn vọng."
      },
      "c4_suicide_note": {
        "name": "Tờ \"thư tuyệt mệnh\"",
        "desc": "Mép trên bị xé, viết bằng mực cũ."
      },
      "c4_journal_1887": {
        "name": "Cuốn nhật ký năm 1887",
        "desc": "Bị xé mất 1 trang khớp mép tờ thư tuyệt mệnh."
      },
      "c4_star_chart": {
        "name": "Bản tính tọa độ S.V.",
        "desc": "Ghi chú của Leonard tố cáo nghi lễ dị giới."
      },
      "c4_velvet_box": {
        "name": "Hộp nhung & Cưa dây",
        "desc": "Lấy từ cặp da của Bá tước Sebastian."
      }
    },
    "hints": [
      {
        "missingClue": "c4_torn_journal_1887",
        "text": "Hãy vào Phòng Bản Đồ Sao kiểm tra hộp dụng cụ (lấy kính lọc) và tủ nhật ký năm 1887."
      },
      {
        "missingClue": "c4_red_lens_shard",
        "text": "Dùng Tấm kính lọc ám khói để kiểm tra kỹ rãnh xoay thị kính ở Mái Vòm."
      },
      {
        "missingClue": "c4_velvet_case",
        "text": "Xuống Sảnh Tầng Trệt kiểm tra danh sách mật mã và chiếc cặp da đặt ở ghế chờ."
      },
      {
        "missingClue": "c4_miriam_saw_sebastian",
        "text": "Đem Mảnh thủy tinh Trăng Đỏ đối chất với Tiến sĩ Miriam và Bá tước Sebastian!"
      }
    ],
    "accusation": {
      "culprits": [
        {
          "value": "miriam",
          "label": "Tiến sĩ Miriam Cole (Phó Giám đốc)"
        },
        {
          "value": "felix",
          "label": "Felix Grant (Nghiên cứu sinh)"
        },
        {
          "value": "gideon",
          "label": "Lão gác tháp Gideon"
        },
        {
          "value": "sebastian",
          "label": "Bá tước Sebastian Vane (Nhà tài trợ)"
        }
      ],
      "mechanisms": [
        {
          "value": "real_suicide",
          "label": "Leonard thực sự trầm cảm tự sát trong đêm Nguyệt thực"
        },
        {
          "value": "red_lens_trap",
          "label": "Cưa ngầm lan can + tráo Thấu Kính Trăng Đỏ khiến Leonard bị ảo giác bước ra ban công lúc 00:12, tạo thư giả từ nhật ký 1887 rồi lên tháo kính lúc 00:20"
        },
        {
          "value": "push_down",
          "label": "Lén đẩy Leonard xuống từ phía sau lúc 00:15 rồi nhảy qua mái nhà trốn xuống sân"
        }
      ],
      "motives": [
        {
          "value": "funding",
          "label": "Tranh giành chức Giám đốc Đài Thiên Văn và kinh phí nghiên cứu"
        },
        {
          "value": "expel",
          "label": "Trả thù vì bị mắng do làm lệch trục kính phụ"
        },
        {
          "value": "occult_rift",
          "label": "Bịt miệng Leonard trước khi ông tố cáo nghi lễ định vị vết nứt dị giới của Hội lên Viện Hàn Lâm (Bản tọa độ + Mảnh kính đỏ + Hộp nhung)"
        }
      ],
      "answer": {
        "culprit": "sebastian",
        "mechanism": "red_lens_trap",
        "motive": "occult_rift"
      },
      "answerLabels": {
        "culprit": "Bá tước Sebastian Vane",
        "mechanism": "Cưa ngầm lan can + tráo Thấu Kính Trăng Đỏ gây ảo giác lúc 00:12 + giả thư tuyệt mệnh từ nhật ký 1887",
        "motive": "Bịt miệng Leonard trước khi tố cáo nghi lễ định vị vết nứt dị giới của Hội"
      },
      "truthParagraphs": [
        "1. Bá tước Sebastian Vane (thành viên cấp cao Hội Quan Sát Hoàng Hôn) tài trợ Đài Thiên Văn để đo tọa độ vết nứt dị giới vào đêm Nguyệt Thực Toàn Phần. Giáo sư Leonard phát hiện ra và định tố cáo lên Viện Hàn Lâm sáng 08/01.",
        "2. Lúc 23:50, Sebastian lẻn vào Phòng Bản Đồ Sao xé 1 trang nhật ký buồn năm 1887 giả làm thư tuyệt mệnh, rồi dùng mật mã lên Mái Vòm cưa ngầm 3/4 thanh lan can phía Đông và lắp tráo Thấu Kính Trăng Đỏ vào ống kính viễn vọng.",
        "3. Để có ngoại phạm tuyệt đối, hắn chèn chốt cửa nhốt Miriam 3 phút rồi xuống sân đứng ngắm trăng cùng lão Gideon lúc 00:05. Đúng 00:12, Leonard ghé mắt vào kính, trúng ảo giác bước thẳng qua lan can bị cưa và rơi xuống tử vong.",
        "4. Lúc 00:20 khi mọi người hỗn loạn dưới sân, Sebastian nhét tờ thư giả vào túi nạn nhân rồi chạy ngược lên Mái Vòm tháo Thấu Kính Trăng Đỏ về — nhưng vô tình làm sứt 1 mảnh thủy tinh đỏ kẹt trong rãnh xoay."
      ]
    }
  },
  {
    "id": "case05",
    "code": "Vụ Án #05",
    "date": "28/01/1890",
    "title": "Phiên Đấu Giá Ngầm Dưới Nhà Hát Sương Đen",
    "difficultyLabel": "★★★★★ Án Chốt",
    "teaser": "Đèn tắt đúng 60 giây trong phòng đấu giá ngầm. Chủ tịch ẩn danh Hội Quan Sát Hoàng Hôn chết không vết thương, rượu không độc, và không ai giẫm lên sàn chuông báo động.",
    "brief": "<strong>22:01 đêm 28/01/1890.</strong> Tại phiên đấu giá kín dưới hầm Nhà Hát Sương Đen, đèn sập đúng <strong>60 giây (22:00–22:01)</strong>. Khi đèn sáng lại, <strong>Nghị sĩ Alistair Crow (Chủ tịch Hội)</strong> đã tắt thở trên ghế chủ tọa — không vết thương, ly rượu vang hoàn toàn sạch độc, tủ kính chứa <em>Chìa Khóa Tro Tàn</em> vẫn khóa kín và sàn gỗ gắn chuông báo động quanh bục không hề kêu! Hãy phá giải vụ án cuối cùng này.",
    "startLog": "22:10 — Cánh cửa thép phòng đấu giá ngầm đã khóa chốt. Mọi sợi dây từ 4 vụ án trước đều hội tụ về đây. Bạn có 20 lượt để vạch trần kẻ chủ mưu!",
    "maxTime": 20,
    "maxSanity": 100,
    "defaultLocation": "stage",
    "sanityFailTip": "Hãy lấy Ống kính đơn của Hội trong Phòng Điều Khiển Ánh Sáng trước khi soi trực tiếp vào Gương Đảo Ngược Khoảnh Khắc.",
    "locations": {
      "stage": {
        "id": "stage",
        "name": "Bục Chủ Tọa & Tủ Kính",
        "subtitle": "Hiện trường trung tâm (có sàn báo động)",
        "desc": "Xung quanh bục Chủ tịch là dải sàn gỗ gắn chuông báo động áp lực cực nhạy — chỉ cần 1 bước chân là reo vang. Nghị sĩ Crow ngả đầu bất động trên ghế; trước mặt ông là ly rượu vang đỏ và một lọ bạc nhỏ đựng thuốc hít trợ tim. Bên cạnh là tủ kính khóa kín chứa Chiếc Chìa Khóa Tro Tàn.",
        "spots": [
          {
            "id": "c5_stage_body",
            "label": "Khám kỹ thi thể Nghị sĩ Crow, ly rượu & lọ thuốc hít bạc",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Ly rượu vang hoàn toàn sạch độc. Mở nắp lọ thuốc hít trợ tim bằng bạc trên bàn ngửi cũng chỉ có mùi muối thơm bình thường — NHƯNG bạn phát hiện hai chi tiết chết người: (1) Môi nạn nhân thoang thoảng mùi hạnh nhân đắng (hơi độc Xyanua!), và (2) Dưới đáy lọ thuốc hít bạc có một vòng sương bạc lạnh buốt vừa mới đọng!",
            "unlockClues": [
              "c5_cyanide_lips",
              "c5_inhaler_frost"
            ],
            "unlockItems": [
              "c5_silver_inhaler"
            ]
          },
          {
            "id": "c5_stage_case",
            "label": "Soi kỹ tủ kính chứa \"Chiếc Chìa Khóa Tro Tàn\"",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Ổ khóa tủ kính nguyên vẹn, nhưng khi soi kỹ mặt đệm nhung bên trong tủ, bạn thấy một VÒNG SƯƠNG BẠC hằn đúng theo hình chiếc chìa khóa! Hoa văn trên chiếc chìa khóa trong tủ cũng hơi mờ nhạt như đồ đúc giả — nghĩa là bảo vật thật ĐÃ BỊ TRÁO mà không cần mở tủ kính!",
            "unlockClues": [
              "c5_fake_key_frost"
            ],
            "unlockItems": []
          }
        ]
      },
      "display": {
        "id": "display",
        "name": "Bục Đấu Giá Phụ & Lô Hàng Số 3",
        "subtitle": "Vị trí cách chủ tọa 6 mét",
        "desc": "Cách bục chủ tọa 6 mét (nằm ngoài vành đai sàn chuông báo động) là bục gỗ của Người Đấu Giá Roland Sterling. Ngay cạnh đó là Lô hàng số 3: một chiếc gương bạc cổ phủ khăn đen mang tên \"Gương Đảo Ngược Khoảnh Khắc\".",
        "spots": [
          {
            "id": "c5_disp_mirror",
            "label": "Lật khăn đen kiểm tra \"Gương Đảo Ngược Khoảnh Khắc\"",
            "costTime": 1,
            "costSanity": 30,
            "reducedSanityWithItem": {
              "itemId": "c5_monocle",
              "newCost": 5
            },
            "resultTextWithItem": "Dùng Ống kính đơn của Hội, bạn hóa giải lực phản chấn (-5 Lý trí) và đọc rõ mặt khắc sau gương: \"Trong bóng tối hoàn toàn, Gương có thể hoán đổi vị trí 2 vật thể có khối lượng tương đương trong bán kính 10m — để lại vòng sương bạc tại cả hai điểm!\" Mặt gương hiện đang lạnh cóng vì vừa được kích hoạt ít nhất 2–3 lần!",
            "resultTextNoItem": "Vừa lật khăn nhìn vào mặt gương bạc, ảnh phản chiếu của chính bạn bỗng quay ngoắt sang nhìn ngược lại khiến đầu óc bạn chao đảo dữ dội (-30 Lý trí)! Bạn vẫn kịp đọc dòng chú giải: Gương hoán đổi 2 vật cùng khối lượng trong bóng tối bán kính 10m và để lại vòng sương bạc!",
            "unlockClues": [
              "c5_mirror_rule"
            ],
            "unlockItems": []
          },
          {
            "id": "c5_disp_podium",
            "label": "Kiểm tra hộc gỗ dưới bục của Người Đấu Giá Roland",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Trong hộc bục có một cuốn sổ giám định viết bằng mực xanh lá (nét chữ nghiêng trái của người thuận tay trái) ghi rõ trọng lượng chuẩn tới từng gram của \"Chìa Khóa Tro Tàn\" (142g) và \"Lọ thuốc hít bạc của Crow\" (48g), kèm một chiếc khăn nhung dính mùi hạnh nhân đắng nồng nặc!",
            "unlockClues": [
              "c5_weight_notes",
              "c5_podium_cyanide"
            ],
            "unlockItems": [
              "c5_weight_ledger",
              "c5_almond_cloth"
            ]
          }
        ]
      },
      "control": {
        "id": "control",
        "name": "Gác Lửng Điều Khiển Ánh Sáng",
        "subtitle": "Hộp cầu dao & Cánh gà",
        "desc": "Khu vực kỹ thuật nhìn xuống toàn bộ phòng đấu giá. Hộp cầu dao chính vẫn còn vương mùi khét nhẹ từ sự cố tắt đèn 60 giây lúc 22:00.",
        "spots": [
          {
            "id": "c5_ctrl_breaker",
            "label": "Khám hộp cầu dao chính & tìm nguyên nhân sập điện 60 giây",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Bên trong hộp cầu dao có dấu sáp ong pha muối dẫn điện tan chảy — một cơ chế hẹn giờ thủ công làm chập ngắt đèn đúng 60 giây lúc 22:00 rồi tự đóng mạch lại! Trên giá đỡ cạnh đó bạn tìm thấy chiếc Ống kính đơn khắc huy hiệu Hội (dùng bảo vệ mắt khi xem dị vật cấp cao).",
            "unlockClues": [
              "c5_timed_blackout"
            ],
            "unlockItems": [
              "c5_monocle"
            ]
          },
          {
            "id": "c5_ctrl_envelope",
            "label": "Kiểm tra phong bì giấu sau hộp dụng cụ của kỹ sư Silas",
            "costTime": 1,
            "costSanity": 0,
            "resultText": "Phong bì chứa 50 bảng tiền mặt và tờ giấy dặn: \"Đừng mở kiểm tra hộp cầu dao trước 22:00.\" Dòng chữ viết bằng MỰC XANH LÁ với nét nghiêng của người thuận tay trái, niêm phong sáp xanh!",
            "unlockClues": [
              "c5_bribe_letter"
            ],
            "unlockItems": [
              "c5_green_note"
            ]
          }
        ]
      }
    },
    "suspects": {
      "vivienne": {
        "id": "vivienne",
        "name": "Nữ Nam Tước Vivienne Cross (35 tuổi)",
        "role": "Khách đấu giá ghế #1",
        "initialDesc": "Vivienne ngồi thẳng lưng đầy kiêu hãnh, găng tay ren đen ôm sát cổ tay, trong túi xách có con dao găm nạm ngọc.",
        "questions": [
          {
            "id": "c5_viv_q1",
            "label": "Hỏi lý do bà mang dao găm và căm ghét Nghị sĩ Crow",
            "answer": "\"Crow từng dùng thủ đoạn cướp đi điền trang nhà tôi, tôi mang dao chỉ để phòng thân khi đi đấu giá ngầm. Đêm nay tôi mang tiền tới chuộc lại khế ước đất — nếu tôi muốn giết hắn, tôi đã không dùng cách kỳ quái không đổ máu thế này!\""
          }
        ],
        "evidenceResponses": {
          "c5_fake_key_frost": {
            "text": "Vivienne nhíu mày: \"Chìa Khóa Tro Tàn bị tráo giả ngay trong tủ khóa sao? Tôi ngồi ghế #1 cách bục phụ chỉ vài bước, trong 60 giây tối om tôi nghe rõ tiếng vải sột soạt bên phía Lô số 3 của ông Roland và tiếng lách cách kim loại nhỏ!\"",
            "unlockClues": [
              "c5_vivienne_heard_roland"
            ]
          }
        }
      },
      "silas": {
        "id": "silas",
        "name": "Kỹ sư Silas Rook (33 tuổi)",
        "role": "Kỹ sư ánh sáng nhà hát",
        "initialDesc": "Silas lau tay đầy dầu vào tạp dề, mắt đảo liên tục về phía hộp cầu dao.",
        "questions": [
          {
            "id": "c5_sil_q1",
            "label": "Hỏi về sự cố sập điện đúng 60 giây lúc 22:00",
            "answer": "\"Tôi thề tôi không gạt cầu dao! Đến 22:00 đèn tự phụt tắt rồi đúng 1 phút sau tự sáng lại, chắc chập điện cũ của nhà hát thôi!\""
          }
        ],
        "evidenceResponses": {
          "c5_green_note": {
            "text": "Silas quỳ thụp xuống lắp bắp: \"Tôi nhận tội nhận hối lộ! Có người nhét phong bì 50 bảng bảo tôi đừng mở hộp cầu dao kiểm tra trước 22:00! Tôi không biết họ định giết người! Trước giờ đấu giá, chỉ có ông Giám định trưởng Roland là người duy nhất lên gác lửng bảo kiểm tra góc chiếu đèn vào Lô hàng số 3!\"",
            "unlockClues": [
              "c5_silas_confess"
            ]
          },
          "c5_timed_blackout": {
            "text": "\"Có thanh sáp hẹn giờ trong cầu dao sao?! Hèn chi người viết thư mực xanh lá dặn tôi tuyệt đối đừng mở nắp cầu dao trước 22:00!\""
          }
        }
      },
      "damien": {
        "id": "damien",
        "name": "Thư ký Damien Vale (29 tuổi)",
        "role": "Thư ký riêng của Nghị sĩ Crow",
        "initialDesc": "Damien đứng sát cánh gà, sắc mặt tái xanh nhưng cố giữ bình tĩnh.",
        "questions": [
          {
            "id": "c5_dam_q1",
            "label": "Hỏi về sức khỏe của Nghị sĩ Crow và dự định tối nay",
            "answer": "\"Ngài Crow bị đau thắt ngực mãn tính, hễ lạnh hoặc căng thẳng là ông phải mở ngay lọ thuốc hít trợ tim bằng bạc đặt trên bàn để hít sâu. Còn về Hội... sáng mai ông ấy định giải tán nhánh cực đoan và niêm phong Chìa Khóa Tro Tàn vĩnh viễn!\""
          }
        ],
        "evidenceResponses": {
          "c5_silver_inhaler": {
            "text": "Damien giật mình: \"Đúng lọ thuốc hít của Ngài Crow! Khi đèn tắt lúc 22:00, nhiệt độ phòng đột ngột giảm buốt, tôi nghe rõ tiếng Ngài Crow ho nhẹ rồi mở nắp hít một hơi rất sâu ở giây thứ 30... Sau đó thì im bặt!\"",
            "unlockClues": [
              "c5_crow_inhaled_dark"
            ]
          },
          "c5_weight_ledger": {
            "text": "\"Trời ơi! Chính Roland Sterling (Phó Chủ tịch Hội) là kẻ phản đối kịch liệt nhất việc giải tán nhánh cực đoan! Hắn thuận tay trái và luôn dùng mực xanh lá ký biên bản giám định!\"",
            "unlockClues": [
              "c5_roland_motive"
            ]
          }
        }
      },
      "roland": {
        "id": "roland",
        "name": "Roland Sterling (47 tuổi)",
        "role": "Người Đấu Giá kiêm Phó Chủ tịch Hội",
        "initialDesc": "Roland cầm chiếc búa đấu giá bằng tay trái, phong thái đường hoàng như một quý ông thượng lưu.",
        "questions": [
          {
            "id": "c5_rol_q1",
            "label": "Hỏi vị trí của ông trong 60 giây tắt đèn",
            "answer": "\"Tôi đứng nguyên tại bục đấu giá phụ cách Ngài Crow tận 6 mét. Nếu tôi bước nửa bước về phía bục Chủ tịch, sàn chuông báo động đã kêu ầm lên rồi! Hơn nữa rượu lẫn lọ thuốc hít của ông ấy đều sạch độc — rõ ràng ông ấy lên cơn đau tim tự nhiên!\""
          },
          {
            "id": "c5_rol_q2",
            "label": "Hỏi về quyền thừa kế ghế Chủ tịch Hội",
            "answer": "\"Đừng nói chuyện vớ vẩn. Là giám định trưởng, tôi chỉ lo giữ an toàn cho các cổ vật trong buổi đấu giá.\""
          }
        ],
        "evidenceResponses": {
          "c5_silver_inhaler": {
            "text": "Roland cười khẩy: \"Lọ thuốc hít đó đã kiểm tra sạch trơn không có độc, ngươi định lấy nó buộc tội ai?\""
          },
          "c5_green_note": {
            "text": "Ánh mắt Roland thoáng dao động: \"Mực xanh lá? Chữ nghiêng trái? Nhiều người có thói quen đó lắm.\""
          },
          "c5_almond_cloth": {
            "text": "Bàn tay trái cầm búa của Roland siết chặt tới trắng bệch: \"Khăn dính mùi hạnh nhân dưới bục của ta... Chỉ là dầu đánh bóng gỗ thôi! Ngươi không thể giải thích làm sao ta giết Crow từ cách 6 mét mà không chạm sàn chuông!\""
          },
          "c5_weight_ledger": {
            "text": "Roland cứng đờ người: \"Số đo trọng lượng 142g và 48g trong sổ giám định... Khoan đã, ngươi đã giải mã được quy luật Gương Đảo Ngược rồi sao?!\"",
            "unlockClues": [
              "c5_roland_shaken"
            ]
          },
          "c5_mirror_rule": {
            "text": "Mặt nạ quý ông của Roland sụp đổ hoàn toàn, hắn bật cười lạnh lẽo: \"Xuất sắc thật đấy, thám tử! Đúng vậy — ta chẳng cần bước nửa bước qua sàn báo động! Hoán đổi lọ thuốc hít độc lúc 22:00:10, đổi lại lọ sạch lúc 22:00:50, tiện tay đổi luôn Chìa Khóa Tro Tàn... Không ngờ mấy vòng sương bạc chết tiệt lại bán đứng ta!\"",
            "unlockClues": [
              "c5_roland_confession"
            ]
          }
        }
      }
    },
    "clues": {
      "c5_cyanide_lips": {
        "tag": "Vật lý",
        "title": "Mùi hạnh nhân đắng trên môi nạn nhân",
        "desc": "Rượu và lọ thuốc trên bàn đều sạch, nhưng nạn nhân thực chất chết vì hít hơi độc Xyanua."
      },
      "c5_inhaler_frost": {
        "tag": "Huyền bí",
        "title": "Vòng sương bạc dưới đáy lọ thuốc hít",
        "desc": "Dấu hiệu lọ thuốc hít vừa bị hoán đổi vị trí bằng dị vật."
      },
      "c5_fake_key_frost": {
        "tag": "Huyền bí",
        "title": "Chìa Khóa Tro Tàn bị tráo giả trong tủ kín",
        "desc": "Đệm nhung trong tủ khóa còn hằn vòng sương bạc, hoa văn chìa khóa mờ giả."
      },
      "c5_mirror_rule": {
        "tag": "Huyền bí",
        "title": "Quy luật \"Gương Đảo Ngược Khoảnh Khắc\"",
        "desc": "Trong bóng tối, hoán đổi 2 vật cùng khối lượng trong bán kính 10m và để lại vòng sương bạc."
      },
      "c5_weight_notes": {
        "tag": "Vật lý",
        "title": "Sổ mực xanh ghi chuẩn 142g & 48g",
        "desc": "Roland ghi chính xác khối lượng Chìa Khóa (142g) và Lọ thuốc hít (48g) để chế bản sao hoán đổi."
      },
      "c5_podium_cyanide": {
        "tag": "Vật lý",
        "title": "Khăn dính mùi hạnh nhân dưới bục Roland",
        "desc": "Chứng tỏ lọ thuốc hít chứa hơi Xyanua đã được thu hồi về bục của Roland."
      },
      "c5_timed_blackout": {
        "tag": "Thời gian",
        "title": "Cầu dao bị cài sáp hẹn giờ tắt 60 giây",
        "desc": "Sự cố tắt đèn lúc 22:00 là hoàn toàn có chủ đích."
      },
      "c5_bribe_letter": {
        "tag": "Vật lý",
        "title": "Thư hối lộ mực xanh lá, nét tay trái",
        "desc": "Khớp chữ viết của Roland; hối lộ Silas không kiểm tra cầu dao trước 22:00."
      },
      "c5_vivienne_heard_roland": {
        "tag": "Lời khai",
        "title": "Tiếng vải sột soạt & kim loại ở Lô số 3",
        "desc": "Vivienne nghe thấy động tĩnh bên bục Roland trong 60 giây tối om."
      },
      "c5_silas_confess": {
        "tag": "Lời khai",
        "title": "Chỉ Roland lên gác lửng trước giờ đấu giá",
        "desc": "Silas khai nhận hối lộ và xác nhận Roland có cơ hội cài sáp vào cầu dao."
      },
      "c5_crow_inhaled_dark": {
        "tag": "Thời gian",
        "title": "Crow hít sâu từ lọ bạc lúc 22:00:30",
        "desc": "Damien xác nhận Crow bị lạnh ngực khi đèn tắt nên mở lọ thuốc hít ngay trong bóng tối."
      },
      "c5_roland_motive": {
        "tag": "Động cơ",
        "title": "Roland phản đối giải tán Hội & muốn tiếm quyền",
        "desc": "Crow định giải tán nhánh cực đoan và niêm phong Chìa Khóa Tro Tàn sáng mai."
      },
      "c5_roland_shaken": {
        "tag": "Lời khai",
        "title": "Roland lộ sơ hở trước sổ đo khối lượng",
        "desc": "Không thể giải thích vì sao lại cân chính xác lọ thuốc hít của Crow."
      },
      "c5_roland_confession": {
        "tag": "Lời khai",
        "title": "Roland thừa nhận cơ chế Gương Đảo Ngược",
        "desc": "Toàn bộ vụ án phòng kín 60 giây đã được bóc trần."
      },
      "c5_secret_vivienne": {
        "tag": "Bí mật sâu thẳm",
        "title": "Bí mật Vivienne: Chúc thư Crow loại tên Roland",
        "desc": "Vivienne hạ giọng thú nhận bà mang theo bản sao chúc thư mật của Crow — trong đó Crow đã gạch tên Roland Sterling khỏi danh sách kế nhiệm Chủ tịch Hội."
      },
      "c5_secret_silas": {
        "tag": "Bí mật sâu thẳm",
        "title": "Bí mật Silas: Thấy lọ bạc trong tay áo trái Roland",
        "desc": "Silas bật khóc khai thêm: khi Roland bước xuống từ gác lửng trước giờ đấu giá, hắn thoáng thấy một chiếc lọ bạc giống hệt lọ thuốc hít của Crow giấu trong tay áo trái."
      },
      "c5_secret_damien": {
        "tag": "Bí mật sâu thẳm",
        "title": "Bí mật Damien: Sơ hở để lộ kế hoạch giải tán Hội",
        "desc": "Damien dằn vặt thú nhận sáng nay chính cậu vô tình nói chuyện gần phòng giám định khiến Roland nghe lỏm được kế hoạch giải tán nhánh cực đoan của Ngài Crow."
      },
      "c5_secret_roland": {
        "tag": "Bí mật sâu thẳm",
        "title": "Bí mật Roland: Kẻ giật dây chuỗi 5 vụ án Hoàng Hôn",
        "desc": "Roland tháo bỏ mặt nạ Phó Chủ tịch, thừa nhận cả 4 vụ án trước (Julian, Henriette, Owen, Sebastian) đều nằm trong kế hoạch mở Cánh Cổng Hoàng Hôn của hắn."
      }
    },
    "items": {
      "c5_monocle": {
        "name": "Ống kính đơn của Hội",
        "desc": "Chống phản chấn Lý trí khi soi Gương Đảo Ngược."
      },
      "c5_silver_inhaler": {
        "name": "Lọ thuốc hít bạc (có sương bạc)",
        "desc": "Lọ sạch, nhưng đáy có vòng sương bạc."
      },
      "c5_weight_ledger": {
        "name": "Sổ đo khối lượng (142g & 48g)",
        "desc": "Mực xanh lá tay trái lấy dưới bục Roland."
      },
      "c5_almond_cloth": {
        "name": "Khăn nhung mùi hạnh nhân",
        "desc": "Tìm thấy dưới bục của Roland."
      },
      "c5_green_note": {
        "name": "Thư hối lộ mực xanh lá",
        "desc": "Giấu sau hộp dụng cụ của Silas."
      }
    },
    "hints": [
      {
        "missingClue": "c5_timed_blackout",
        "text": "Hãy lên Gác Lửng Điều Khiển Ánh Sáng kiểm tra cầu dao (lấy Ống kính đơn) và phong bì của kỹ sư Silas."
      },
      {
        "missingClue": "c5_mirror_rule",
        "text": "Dùng Ống kính đơn để kiểm tra Lô hàng số 3 (Gương Đảo Ngược) tại Bục Đấu Giá Phụ."
      },
      {
        "missingClue": "c5_crow_inhaled_dark",
        "text": "Đem Lọ thuốc hít bạc và Sổ đo khối lượng đối chất với Thư ký Damien để biết chuyện xảy ra lúc 22:00:30."
      },
      {
        "missingClue": "c5_roland_confession",
        "text": "Khi đã nắm Quy luật Gương Đảo Ngược và Sổ đo khối lượng, hãy đem đối chất thẳng với Roland Sterling!"
      }
    ],
    "accusation": {
      "culprits": [
        {
          "value": "vivienne",
          "label": "Nữ Nam Tước Vivienne Cross (Khách đấu giá)"
        },
        {
          "value": "silas",
          "label": "Kỹ sư ánh sáng Silas Rook"
        },
        {
          "value": "damien",
          "label": "Thư ký riêng Damien Vale"
        },
        {
          "value": "roland",
          "label": "Roland Sterling (Người Đấu Giá / Phó Chủ tịch Hội)"
        }
      ],
      "mechanisms": [
        {
          "value": "poison_wine",
          "label": "Đầu độc ly rượu vang của Crow rồi nhảy qua sàn chuông trong bóng tối"
        },
        {
          "value": "mirror_swap",
          "label": "Cài sáp tắt đèn 60s, dùng Gương Đảo Ngược tráo lọ thuốc hít hơi Xyanua (22:00:10), chờ Crow hít chết rồi tráo lại lọ sạch (22:00:50) cùng Chìa Khóa giả"
        },
        {
          "value": "silas_gas",
          "label": "Bơm khí độc từ ống thông gió trên gác lửng xuống thẳng ghế chủ tọa"
        }
      ],
      "motives": [
        {
          "value": "estate",
          "label": "Trả thù vụ cướp điền trang gia tộc và chiếm khế ước đất"
        },
        {
          "value": "police",
          "label": "Bịt đầu mối vì Crow phát hiện thư ký tuồn tin cho cảnh sát"
        },
        {
          "value": "usurp_key",
          "label": "Tiếm quyền Hội Quan Sát Hoàng Hôn, ngăn giải tán nhánh cực đoan và chiếm Chìa Khóa Tro Tàn thật (Sổ 142g/48g + Thư mực xanh + Khăn Xyanua)"
        }
      ],
      "answer": {
        "culprit": "roland",
        "mechanism": "mirror_swap",
        "motive": "usurp_key"
      },
      "answerLabels": {
        "culprit": "Roland Sterling (Phó Chủ tịch Hội)",
        "mechanism": "Cài sáp tắt đèn 60s + dùng Gương Đảo Ngược tráo lọ thuốc hít hơi Xyanua rồi tráo ngược lại lọ sạch & tráo Chìa Khóa",
        "motive": "Tiếm quyền Hội, ngăn giải tán nhánh cực đoan và chiếm Chìa Khóa Tro Tàn thật"
      },
      "truthParagraphs": [
        "1. Nghị sĩ Alistair Crow quyết định giải tán nhánh cực đoan của Hội Quan Sát Hoàng Hôn và niêm phong Chiếc Chìa Khóa Tro Tàn. Phó Chủ tịch Roland Sterling lập mưu hạ sát ông ngay giữa phiên đấu giá để chiếm bảo vật và tiếm quyền.",
        "2. Roland cân chuẩn trọng lượng Chìa Khóa Tro Tàn (142g) và lọ thuốc hít trợ tim của Crow (48g) để chế bản sao giống hệt (lọ giả nạp hơi độc Xyanua). Hắn hối lộ kỹ sư Silas 50 bảng bằng thư mực xanh lá tay trái rồi cài thanh sáp hẹn giờ tắt đèn đúng 60 giây vào cầu dao.",
        "3. Đúng 22:00 đèn tắt, cái lạnh đột ngột khiến Crow lên cơn tức ngực. Trong bóng tối, Roland đứng yên ngoài sàn chuông báo động và dùng Gương Đảo Ngược Khoảnh Khắc (Lô số 3) hoán đổi lọ thuốc hít Xyanua lên bàn Crow lúc 22:00:10.",
        "4. Crow hít sâu lúc 22:00:30 và tắt thở im lặng. Trước khi đèn sáng lúc 22:01, Roland dùng Gương tráo ngược lại lọ thuốc sạch lên bàn Crow (để xóa dấu vết độc trong lọ) và tráo luôn Chìa Khóa giả vào tủ kính khóa kín — nhưng những vòng sương bạc lạnh buốt và cuốn sổ ghi 142g/48g đã vạch trần hoàn toàn hắn."
      ]
    }
  }
];
