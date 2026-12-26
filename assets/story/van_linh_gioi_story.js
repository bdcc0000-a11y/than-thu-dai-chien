// Vạn Linh Giới — 12 Chapters + 36 NPCs + Pet Lore Registry (Auto-loaded by index.html)
window.VAN_LINH_STORY = {
  "game_title": "Vạn Linh Giới — Thần Thú Đại Chiến",
  "tagline": "Không bắt để sở hữu. Lập khế để cùng nhau thành thần.",
  "world_map_size": [
    400,
    400
  ],
  "power_system": {
    "tamer_tiers": [
      {
        "tier": 1,
        "name": "Tân Khế Giả",
        "lv_range": [
          1,
          15
        ],
        "gear": "Áo vải & Gậy gỗ"
      },
      {
        "tier": 2,
        "name": "Khế Ước Sư",
        "lv_range": [
          16,
          35
        ],
        "gear": "Giáp nhẹ nguyên tố"
      },
      {
        "tier": 3,
        "name": "Vương Khế Sư",
        "lv_range": [
          36,
          58
        ],
        "gear": "Giáp Vương Giả"
      },
      {
        "tier": 4,
        "name": "Thần Khế Giả",
        "lv_range": [
          59,
          75
        ],
        "gear": "Thần Giáp & Thần Binh"
      }
    ],
    "beast_tiers": [
      "Ấu Linh",
      "Chiến Linh",
      "Vương Linh",
      "Thần Linh"
    ]
  },
  "endings": [
    {
      "id": "true_ending",
      "name": "Thiên Khế Vương",
      "condition": "dongTam >= 80 && forgaveXichNha && letGoPower",
      "summary": "12 Thiên Trụ bừng sáng, Hư Không phong ấn hoàn toàn, người và Linh Thú tự do bình đẳng."
    },
    {
      "id": "bad_ending",
      "name": "Bá Chủ Vạn Linh",
      "condition": "dongTam < 50 || !forgaveXichNha || !letGoPower",
      "summary": "Giữ sức mạnh Ma Thần, lập nên yên bình bằng nỗi sợ hãi."
    },
    {
      "id": "secret_ending",
      "name": "Người Gác Mới",
      "condition": "dongTam === 100 && secretsCleared >= 12 && takeGuardianSeal",
      "summary": "Tự phong ấn thay Thần Linh đầu tiên giữ Thiên Trụ 12; 4 đồng đội tiếp tục hành trình mở hậu truyện."
    }
  ],
  "chapters": [
    {
      "ch": 1,
      "title": "Đền Sấm",
      "region": "dien",
      "pillar": 1,
      "boss": "Lôi Hoàng Hổ (Bị Ấn)",
      "mechanic": "Phá Vô Hồn Ấn trên trán, không giết thú",
      "unlocks": [
        "Xích Diễm",
        "Ấu Linh → Chiến Linh",
        "Bậc 2"
      ]
    },
    {
      "ch": 2,
      "title": "Đảo Bay Thác Trời",
      "region": "nuoc",
      "pillar": 2,
      "boss": "Viêm Khốc & Chim Công Lửa Mặt Trời",
      "mechanic": "Không chiến trên lưng Cá Voi Đảo Bay",
      "unlocks": [
        "Lam Tịch",
        "Cưỡi Thú Bay"
      ]
    },
    {
      "ch": 3,
      "title": "Rừng Anh Đào Lụa",
      "region": "cay",
      "pillar": 3,
      "boss": "Vương Linh Nhện Anh Đào (Thần Linh Giả)",
      "mechanic": "Lựa chọn cứu rừng (+15 Đồng Tâm) hay truy sát Xích Nha (-10)",
      "unlocks": [
        "Thanh Diệp"
      ]
    },
    {
      "ch": 4,
      "title": "Hải Đăng Bão",
      "region": "dien",
      "pillar": 4,
      "boss": "Bạch Tuộc Hải Đăng (Bị Ấn)",
      "mechanic": "Phá Ấn đồng thời giữ ngọn đèn Hải Đăng không tắt",
      "unlocks": [
        "Tử Điện"
      ]
    },
    {
      "ch": 5,
      "title": "Kim Tự Tháp Bão Cát",
      "region": "tho",
      "pillar": 5,
      "boss": "Đô Đốc Thiết Cốt & Tê Tê Kim Cương",
      "mechanic": "Giáp miễn nhiễm đòn thường — dùng Hợp Kích Đồng Tâm phá giáp",
      "unlocks": [
        "Cổ Ngữ Thiên Khế"
      ]
    },
    {
      "ch": 6,
      "title": "Đền Cổ Rêu Ngọc",
      "region": "cay",
      "pillar": 6,
      "boss": "Ngọc Ngạc Vương (Tự Nguyện Thử Thách)",
      "mechanic": "Đấu danh dự công bằng, không bị ấn",
      "unlocks": [
        "Ấn Chứng Danh Dự"
      ]
    },
    {
      "ch": 7,
      "title": "Thác Hóa Rồng",
      "region": "nuoc",
      "pillar": 7,
      "boss": "Ấn Thuật Sư Huyền Tà (Đội Hộ Vệ)",
      "mechanic": "Hộ tống Kim Lý tự bơi ngược thác hóa Chân Long",
      "unlocks": [
        "Kim Lý — Hoàng Kim Thần Long"
      ]
    },
    {
      "ch": 8,
      "title": "Đỉnh Trăng Khuyết",
      "region": "am",
      "pillar": 8,
      "boss": "Vong Ký & Sói Thiên Hà (Cõi Mộng)",
      "mechanic": "Hư Vực xóa tên đồng đội; đánh thức ký ức bằng Thiên Khế",
      "unlocks": [
        "Mảnh Ký Ức Hàn Linh"
      ]
    },
    {
      "ch": 9,
      "title": "Long Vực Hỏa",
      "region": "hoa",
      "pillar": 9,
      "boss": "Cổ Long Hỏa & Tâm Ma Xích Diễm",
      "mechanic": "Kiềm chế hỏa diễm giúp Xích Diễm đột phá",
      "unlocks": [
        "Xích Diễm Bậc 3",
        "Viêm Hoàng → Vương Linh"
      ]
    },
    {
      "ch": 10,
      "title": "Long Vực Thủy",
      "region": "nuoc",
      "pillar": 10,
      "boss": "Hắc Triều & Cổ Long Thủy (Giữa Sóng Thần)",
      "mechanic": "Phá Ấn trong 90 giây cứu cả thành phố lẫn rồng",
      "unlocks": [
        "Lam Tịch Bậc 3",
        "Thương Hải Long → Vương Linh"
      ]
    },
    {
      "ch": 11,
      "title": "Long Vực Mộc",
      "region": "cay",
      "pillar": 11,
      "boss": "Cổ Long Mộc & Phán Quyết Xích Nha",
      "mechanic": "Quyết định Tha Thứ (True/Secret) hay Trả Thù (Bad)",
      "unlocks": [
        "Thanh Diệp Bậc 3",
        "Cổ Lâm Lộc → Vương Linh"
      ]
    },
    {
      "ch": 12,
      "title": "Long Vực Ám — Hư Không Chi Đỉnh",
      "region": "am",
      "pillar": 12,
      "boss": "Vô Hồn Đế Dạ Huyền (Hư Không Ma Thần)",
      "mechanic": "3 Pha: Giải phóng 4 Cổ Long → Phá Giáp Hư Không → Gọi ký ức Hàn Linh",
      "unlocks": [
        "Thần Hóa Bậc 4 Toàn Đội",
        "3 Kết Thúc"
      ]
    }
  ],
  "npcs": [
    {
      "id": "npc_01_xich_diem",
      "name": "Xích Diễm",
      "faction": "ally_core",
      "role": "Chiến binh Hỏa tiên phong",
      "chapters": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12
      ],
      "region": "hoa",
      "ring": 2,
      "pos": [
        116,
        118
      ],
      "tier": "2->4",
      "level": 18,
      "partner": "Viêm Hoàng Hổ",
      "element": "Hỏa",
      "passive": "Hỏa Hồn Cộng Hưởng (+20% Công toàn đội)",
      "skill": "Viêm Bộc Liên Trảo (Phá giáp & Cháy)",
      "dialogues": {
        "intro": "Đứng yên! Lính Vô Hồn giờ còn giả dạng ăn mày vác gậy gỗ nữa à? Để Viêm Hoàng thiêu sạch cái bẫy của ngươi!",
        "join": "Ta không tin người nghe được tiếng thú. Nhưng hổ của ta tin ngươi. Vậy ta tin hổ của ta.",
        "battle": "Đừng chần chừ! Lửa của ta mở đường, ngươi đánh vỡ Ấn trên trán nó đi!",
        "climax": "Ngọn lửa này từng thiêu rụi nhà ta… Nhưng hôm nay, ta cầm nó để bảo vệ những người đứng sau lưng mình!"
      },
      "skin": "hoa",
      "skinStage": 4,
      "petId": 9
    },
    {
      "id": "npc_02_lam_tich",
      "name": "Lam Tịch",
      "faction": "ally_core",
      "role": "Quân sư & Hộ thuẫn Thủy",
      "chapters": [
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12
      ],
      "region": "nuoc",
      "ring": 2,
      "pos": [
        284,
        116
      ],
      "tier": "2->4",
      "level": 22,
      "partner": "Thương Hải Long",
      "element": "Thủy",
      "passive": "Thủy Tĩnh Hộ Tâm (+18% Thủ & Kháng khống chế)",
      "skill": "Thủy Kính Tịnh Hóa (Khiên 25% HP + Giải Ấn chậm)",
      "dialogues": {
        "intro": "Kẻ ngoài tộc không được bước lên Đảo Bay. Trưởng lão đã ra lệnh đóng cửa biển.",
        "join": "Sóng không hỏi bờ có đồng ý không. Ta cũng vậy, từ hôm nay.",
        "battle": "Giữ vững đội hình! Thủy kính đã dựng — phản công ngay!",
        "climax": "Nếu thế giới chỉ cho hai con đường tàn nhẫn, ta cùng ngươi tự xé ra con đường thứ ba!"
      },
      "skin": "thuy",
      "skinStage": 4,
      "petId": 20
    },
    {
      "id": "npc_03_thanh_diep",
      "name": "Thanh Diệp",
      "faction": "ally_core",
      "role": "Xạ thủ & Trị liệu Mộc",
      "chapters": [
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12
      ],
      "region": "cay",
      "ring": 2,
      "pos": [
        114,
        288
      ],
      "tier": "2->4",
      "level": 26,
      "partner": "Cổ Lâm Lộc",
      "element": "Mộc",
      "passive": "Sinh Mệnh Chi Ca (+20% Đồng Tâm & Hồi HP)",
      "skill": "Anh Đào Sinh Mệnh Tiễn (Xuyên thấu + Hồi 18% HP đội)",
      "dialogues": {
        "intro": "Nghe thấy tiếng cây anh đào đang khóc không? Ngươi không có mùi sắt rỉ của Vô Hồn… Giúp ta cứu bầy nhện con trước đã!",
        "join": "Mũi tên của ta sẽ chỉ bắn để bảo vệ sự sống. Đi thôi, Cổ Lâm Lộc cũng thích đi cùng ngươi.",
        "battle": "Cứ xông lên, sinh mệnh chi ca sẽ giữ vết thương của mọi người khép lại!",
        "climax": "Mười năm qua đêm nào ta cũng mơ thấy biển lửa ấy. Nhưng nếu mũi tên này bắn ra, ta có khác gì hắn không?"
      },
      "skin": "moc",
      "skinStage": 4,
      "petId": 13
    },
    {
      "id": "npc_04_tu_dien",
      "name": "Tử Điện",
      "faction": "ally_core",
      "role": "Sát thủ tốc độ Lôi",
      "chapters": [
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12
      ],
      "region": "dien",
      "ring": 2,
      "pos": [
        286,
        292
      ],
      "tier": "2->4",
      "level": 30,
      "partner": "Lôi Ảnh Lang",
      "element": "Lôi",
      "passive": "Thiểm Điện Truy Kích (+25% Tốc đánh & Chí mạng)",
      "skill": "Cửu Tiêu Lôi Thiểm (Lướt 5 hit chí mạng)",
      "dialogues": {
        "intro": "Tránh ra, lũ rùa bò! Bão cấp này mà cũng đòi leo Hải Đăng? Để Lôi Ảnh của ta kết thúc trong ba nhịp thở!",
        "join": "Khụ… Đừng nhìn ta bằng ánh mắt đó. Ta chỉ nói một lần duy nhất thôi: …Cảm ơn. Từ nay lưng ngươi để ta giữ.",
        "battle": "Chậm quá! Nhìn theo vệt sét của ta mà đánh bồi vào!",
        "climax": "Sư huynh chọn bán linh hồn để nhanh mạnh, còn ta chọn chạy chậm hơn một chút — để không bỏ ai lại phía sau!"
      },
      "skin": "loi",
      "skinStage": 4,
      "petId": 1
    },
    {
      "id": "npc_05_nguoi_gac",
      "name": "Người Gác Thiên Trụ",
      "faction": "ally_core",
      "role": "Thần Linh Đầu Tiên — Dẫn đường",
      "chapters": [
        1,
        8,
        12
      ],
      "region": "cay",
      "ring": 1,
      "pos": [
        203,
        203
      ],
      "tier": "Thần (30%)",
      "level": 70,
      "partner": "Bản thể Thái Cổ Khế Thú",
      "element": "Quang",
      "passive": "Phá Ấn Thần Quang (-40% Kháng Ấn Boss)",
      "skill": "Thiên Trụ Cộng Hưởng (Mở khóa Thần Hóa)",
      "dialogues": {
        "intro": "Mười một trụ còn lại đang khóc. Ngươi có nghe thấy không?",
        "camp": "Thiên Khế chưa bao giờ là sợi xích. Nó là lời hứa hai sinh mệnh chọn đứng cạnh nhau giữa giông bão.",
        "climax": "Ta đã giữ cánh cửa này suốt một trăm mùa đông để chờ một kẻ không gọi Linh Thú là 'vật sở hữu'. Ta mừng vì đã đợi được ngươi."
      },
      "skin": "loi",
      "skinStage": 4,
      "petId": 8
    },
    {
      "id": "npc_06_kim_ly",
      "name": "Kim Lý (Chân Long Hoàng Kim)",
      "faction": "ally_core",
      "role": "Thần Thú đồng hành thứ 6",
      "chapters": [
        7,
        8,
        9,
        10,
        11,
        12
      ],
      "region": "nuoc",
      "ring": 3,
      "pos": [
        346,
        200
      ],
      "tier": "Ấu→Thần",
      "level": 55,
      "partner": "Bản thể Hoàng Kim Thần Long",
      "element": "Thủy/Quang",
      "passive": "Ý Chí Nghịch Lưu (Miễn nhiễm choáng & sợ hãi)",
      "skill": "Nghịch Lưu Long Khiếu (Xua tan Hư Vực +30% Đồng Tâm)",
      "dialogues": {
        "intro": "(Tiếng vùng vẫy giữa thác dữ): ...Đừng đóng Ấn lên ta! Dù rách hết vảy, ta cũng sẽ tự bơi lên đỉnh!",
        "join": "Không ai ban cho ta đôi cánh này. Thần hóa không phải quà — Thần hóa là đường tự đi!",
        "battle": "Gió ngược càng mạnh, vảy rồng càng sáng! Cùng ta xuyên thủng Hư Không!"
      },
      "skin": "thuy",
      "skinStage": 4,
      "petId": 22
    },
    {
      "id": "npc_07_thiet_cuong",
      "name": "Lão Thợ Rèn Thiết Cương",
      "faction": "ally_support",
      "role": "Rèn Giáp & Hộ vệ Làng Lôi Phong",
      "chapters": [
        1,
        5,
        9
      ],
      "region": "cay",
      "ring": 1,
      "pos": [
        206,
        203
      ],
      "tier": "2",
      "level": 20,
      "partner": "Búa Lôi Đá",
      "element": "Thổ",
      "passive": "Rèn Giáp Bậc 1→3",
      "skill": "Chấn Địa Thiết Chùy (Choáng tiểu đội địch)",
      "dialogues": {
        "intro": "Gậy gỗ đánh không vỡ nổi xích sắt đâu nhóc! Đem mảnh lôi thạch về đây, lão rèn cho ngươi bộ giáp xứng với con hổ nhỏ kia.",
        "battle": "Lũ lính Vô Hồn dám bén mảng tới Làng Lôi Phong? Nếm thử búa già này!"
      },
      "skin": "moc",
      "skinStage": 2,
      "petId": 23
    },
    {
      "id": "npc_08_ba_muc_thao",
      "name": "Bà Mục Thảo",
      "faction": "ally_support",
      "role": "Y Sư & Chế Thuốc Giải Ấn Độc",
      "chapters": [
        1,
        3
      ],
      "region": "cay",
      "ring": 1,
      "pos": [
        194,
        201
      ],
      "tier": "1",
      "level": 12,
      "partner": "Thỏ Ngọc Thảo",
      "element": "Mộc",
      "passive": "Hồi 100% HP & Giải Vô Hồn Độc",
      "skill": "Sương Thảo Tái Sinh",
      "dialogues": {
        "intro": "Dân làng sợ tiếng sấm, nhưng lão nhìn thấy mắt con hổ con ấy sáng lắm. Nó không hung dữ, nó chỉ đang sợ bị bỏ lại thôi.",
        "camp": "Cầm lấy gói thảo dược này. Lũ lính Vô Hồn dùng độc làm thú phát điên, nhớ rửa vết thương cho chúng ngay sau trận nhé."
      },
      "skin": "moc",
      "skinStage": 1,
      "petId": 7
    },
    {
      "id": "npc_09_hai_yen",
      "name": "Hải Yến",
      "faction": "ally_support",
      "role": "Trinh Sát Không Trung",
      "chapters": [
        2,
        10
      ],
      "region": "nuoc",
      "ring": 2,
      "pos": [
        278,
        114
      ],
      "tier": "2",
      "level": 24,
      "partner": "Bạch Dực Ưng",
      "element": "Phong",
      "passive": "Huấn luyện Cưỡi Thú Bay",
      "skill": "Không Kích Lông Vũ (Phá xiềng không trung)",
      "dialogues": {
        "intro": "Sợ độ cao thì ôm chặt cổ ưng vào! Trên tầng mây này, kẻ nào do dự kẻ đó rơi trước!",
        "battle": "Ta bọc hậu bên cánh trái Cá Voi, ngươi lao thẳng vào con Chim Công Lửa kia đi!"
      },
      "skin": "moc",
      "skinStage": 2,
      "petId": 8
    },
    {
      "id": "npc_10_huyen_minh",
      "name": "Trưởng Lão Huyền Minh",
      "faction": "ally_support",
      "role": "Đại Sư Hải Tộc",
      "chapters": [
        2,
        10
      ],
      "region": "nuoc",
      "ring": 2,
      "pos": [
        284,
        108
      ],
      "tier": "3",
      "level": 48,
      "partner": "Huyền Vũ Thần Quy",
      "element": "Thủy",
      "passive": "Thủy Bích Hộ Thành (+35% Phòng thủ toàn trận)",
      "skill": "Huyền Vũ Trấn Hải (Chặn sóng thần)",
      "dialogues": {
        "intro": "Hải Tộc tồn tại trăm năm nhờ không dính vào chiến tranh đất liền. Lam Tịch, quay về ngay!",
        "climax": "Lão đã già nên sợ đổi thay… Nhưng nhìn Lam Tịch đứng cạnh ngươi, lão biết Hải Tộc từ nay sẽ không còn trốn sau bức tường nữa."
      },
      "skin": "thuy",
      "skinStage": 3,
      "petId": 21
    },
    {
      "id": "npc_11_moc_lan",
      "name": "Mộc Lan",
      "faction": "ally_support",
      "role": "Tiểu Thủ Hộ Rừng Anh Đào",
      "chapters": [
        3,
        11
      ],
      "region": "cay",
      "ring": 2,
      "pos": [
        110,
        284
      ],
      "tier": "2",
      "level": 24,
      "partner": "Phấn Điệp Linh",
      "element": "Mộc",
      "passive": "Mở lối tắt tơ lụa & Giải Cháy",
      "skill": "Mưa Phấn Dập Lửa",
      "dialogues": {
        "intro": "Sư tỷ nói tơ anh đào cắt được thép, nhưng dịu dàng đủ để đỡ một cánh hoa rơi. Đi lối này, bọn trẻ đang trốn trong hốc cổ thụ!",
        "battle": "Phấn Điệp, rải sương dập lửa! Không được để rừng cháy thêm nữa!"
      },
      "skin": "moc",
      "skinStage": 2,
      "petId": 15,
      "storyChoice": {
        "flag": "savedForestCh3",
        "prompt": "Biển lửa của Xích Nha đang nuốt Rừng Anh Đào! Bạn chọn hành động nào?",
        "options": [
          {
            "label": "🌿 Cứu bầy thú con & dập lửa trước (+15 Đồng Tâm)",
            "dongTam": 15,
            "val": true,
            "reply": "Cảm ơn ngươi! Bầy nhện con an toàn rồi — Thanh Diệp sẽ không bao giờ quên ân tình này!"
          },
          {
            "label": "⚔️ Truy sát Xích Nha ngay lập tức (-10 Đồng Tâm, +800 Vàng)",
            "dongTam": -10,
            "val": false,
            "gold": 800,
            "reply": "Ngươi đuổi kịp đoàn quân địch, nhưng nửa khu rừng đã hóa tro… Thanh Diệp im lặng quay đi."
          }
        ]
      }
    },
    {
      "id": "npc_12_loi_hai",
      "name": "Lão Thuyền Trưởng Lôi Hải",
      "faction": "ally_support",
      "role": "Hải Hành Sư Bến Hải Đăng",
      "chapters": [
        4,
        10
      ],
      "region": "dien",
      "ring": 2,
      "pos": [
        282,
        286
      ],
      "tier": "2",
      "level": 28,
      "partner": "Thiết Hải Cẩu",
      "element": "Thủy/Lôi",
      "passive": "Lái tàu xuyên bão & Tiếp sáng Hải Đăng",
      "skill": "Sóng Thép Xung Phong",
      "dialogues": {
        "intro": "Bốn mươi năm đi biển, đèn tắt là cả trăm mạng chìm! Các cháu lo phá Ấn con bạch tuộc, giữ lửa cứ để thân già này!",
        "battle": "Giữ chặt mạn tàu! Sóng cao mười trượng cũng không đánh chìm được con tàu này!"
      },
      "skin": "thuy",
      "skinStage": 2,
      "petId": 16
    },
    {
      "id": "npc_13_sa_phi",
      "name": "Sa Phi",
      "faction": "ally_support",
      "role": "Hộ Vệ Lăng Mộ Sa Mạc",
      "chapters": [
        5
      ],
      "region": "tho",
      "ring": 3,
      "pos": [
        200,
        340
      ],
      "tier": "3",
      "level": 36,
      "partner": "Ảo Ảnh Sa Hồ",
      "element": "Thổ",
      "passive": "Phá bẫy lăng mộ & Miễn bão cát",
      "skill": "Sa Mạc Huyễn Ảnh (Tăng 30% Né tránh)",
      "dialogues": {
        "intro": "Đế Quốc Vô Hồn tưởng dưới cát chỉ có vàng và kiếm. Sai rồi — dưới đó là lời thề đầu tiên của tổ tiên chúng ta.",
        "battle": "Bẫy cơ quan đã tắt! Nhắm thẳng vào khớp mai con Tê Tê Kim Cương!"
      },
      "skin": "moc",
      "skinStage": 3,
      "petId": 5
    },
    {
      "id": "npc_14_mac_van",
      "name": "Học Giả Mặc Văn",
      "faction": "ally_support",
      "role": "Nhà Khảo Cổ & Giải Mã Cổ Ngữ",
      "chapters": [
        5,
        6,
        8
      ],
      "region": "tho",
      "ring": 3,
      "pos": [
        54,
        204
      ],
      "tier": "2",
      "level": 32,
      "partner": "Minh Nhãn Cú",
      "element": "Quang",
      "passive": "Thấu Thị Nhược Điểm (-20% Giáp Boss)",
      "skill": "Ấn Ký Giải Mã (Mở 12 Bí Mật 400×400)",
      "dialogues": {
        "intro": "Khoan đã, đừng đập bức tượng đó! Nhìn dòng cổ ngữ kìa: Vô Hồn Đế… tên thật của hắn từng khắc ngay cạnh tổ tiên cậu!",
        "camp": "Càng đi ra rìa bản đồ 400×400, mật độ cổ ngữ càng dày. Tứ Đại Thánh Vực 4 góc chính là 4 chìa khóa giữ ký ức cổ!"
      },
      "skin": "loi",
      "skinStage": 2,
      "petId": 19
    },
    {
      "id": "npc_15_luc_truc",
      "name": "Lục Trúc",
      "faction": "ally_support",
      "role": "Kẻ Gác Đầm Rêu Ngọc",
      "chapters": [
        6
      ],
      "region": "cay",
      "ring": 3,
      "pos": [
        200,
        60
      ],
      "tier": "2",
      "level": 35,
      "partner": "Ngọc Thiềm Thừ",
      "element": "Mộc/Thủy",
      "passive": "Giải độc đầm lầy & Chứng giám Danh Dự",
      "skill": "Bọt Ngọc Thanh Tẩy",
      "dialogues": {
        "intro": "Tổ tiên ta từng xích hàng trăm Linh Thú để xây cung điện vàng. Kết cục? Cung điện chìm xuống bùn, chỉ còn rêu và hối hận.",
        "battle": "Nhớ lấy: Ngọc Ngạc Vương không bị Ấn. Hãy đánh đường hoàng bằng tất cả lòng tôn trọng!"
      },
      "skin": "moc",
      "skinStage": 2,
      "petId": 4
    },
    {
      "id": "npc_16_nguyet_anh",
      "name": "Dạ Miêu Sứ Nguyệt Ảnh",
      "faction": "ally_support",
      "role": "Người Giữ Tơ Ký Ức Đỉnh Trăng",
      "chapters": [
        8,
        12
      ],
      "region": "am",
      "ring": 3,
      "pos": [
        340,
        200
      ],
      "tier": "3",
      "level": 46,
      "partner": "Nguyệt Ảnh Hắc Miêu",
      "element": "Ám/Quang",
      "passive": "Tơ Trăng Ký Ức (Miễn nhiễm xóa ký ức Hư Vực)",
      "skill": "Ánh Trăng Phá Mộng (Giải ảo ảnh)",
      "dialogues": {
        "intro": "Mắt ta không thấy ánh sáng, nên ta thấy rõ nhất sợi dây giữa tim người và tim thú. Nắm tay nhau đi, đừng để bóng đêm gọi nhầm tên các ngươi.",
        "battle": "Gọi tên đồng đội đi! Chỉ cần ngươi còn nhớ, giấc mơ của Vong Ký sẽ lập tức vỡ vụn!"
      },
      "skin": "loi",
      "skinStage": 3,
      "petId": 19
    },
    {
      "id": "npc_17_viem_lao",
      "name": "Viêm Lão",
      "faction": "ally_support",
      "role": "Sư Phụ Xích Diễm — Bậc Thầy Hỏa Khế",
      "chapters": [
        9,
        12
      ],
      "region": "hoa",
      "ring": 4,
      "pos": [
        44,
        42
      ],
      "tier": "3+",
      "level": 56,
      "partner": "Dung Nham Sư Vương",
      "element": "Hỏa",
      "passive": "Lửa Trấn Tâm (+25% Kháng Hỏa & Sát thương phá ấn)",
      "skill": "Sư Vương Hỏa Vực (Chặn quân viện binh địch)",
      "dialogues": {
        "intro": "Xích Diễm, lửa không có tội — sợ lửa mới khiến lửa hóa điên! Cứ tiến lên, đám chuột nhắt ngoài này để sư phụ tiếp đãi!",
        "climax": "Tốt lắm đồ đệ! Ngọn lửa hôm nay không thiêu đốt — nó đang soi sáng cả Long Vực!"
      },
      "skin": "hoa",
      "skinStage": 3,
      "petId": 2
    },
    {
      "id": "npc_18_co_khi_su",
      "name": "Cổ Khí Sư (Lão Tạc Thần)",
      "faction": "ally_support",
      "role": "Thần Tượng Rèn Thần Giáp Bậc 4",
      "chapters": [
        9,
        10,
        11,
        12
      ],
      "region": "tho",
      "ring": 4,
      "pos": [
        356,
        358
      ],
      "tier": "3+",
      "level": 60,
      "partner": "Kim Cang Thạch Khôi",
      "element": "Thổ",
      "passive": "Rèn Thần Giáp & Thần Binh Bậc 4",
      "skill": "Thiên Trụ Kim Cang Trận (Miễn tử 1 lần cho đội)",
      "dialogues": {
        "intro": "Một trăm năm mới lại thấy năm ngọn lửa đồng tâm cháy cùng lúc! Đưa mảnh Thiên Trụ đây — hôm nay lão sẽ gõ lại tiếng búa của thời đại thần thoại!",
        "battle": "Giáp lão rèn mà vỡ trước con Ma Thần kia thì lão vứt búa luôn! Xông lên!"
      },
      "skin": "moc",
      "skinStage": 3,
      "petId": 23
    },
    {
      "id": "npc_19_vo_hon_de",
      "name": "Vô Hồn Đế — Dạ Huyền",
      "faction": "enemy",
      "role": "Hoàng Đế Đế Quốc Vô Hồn (Boss Cuối Ch.12)",
      "chapters": [
        8,
        12
      ],
      "region": "am",
      "ring": 4,
      "pos": [
        364,
        364
      ],
      "tier": "4+",
      "level": 75,
      "partner": "Hư Không Ma Thần (Hợp thể 4 Cổ Long)",
      "element": "Ám/Hư Không",
      "mechanic": "3 Pha: Giải phóng 4 Cổ Long → Phá giáp Hư Không → Gọi ký ức Hàn Linh",
      "dialogues": {
        "intro": "Hậu duệ Khế Nguyên… Ngươi còn tin vào thứ tình cảm mong manh giết chết đồng bạn sao? Không còn cảm xúc sẽ không còn chia ly!",
        "battle": "Chứng kiến đi! Sức mạnh của bốn Cổ Long hợp nhất — đây mới là vĩnh hằng!",
        "defeat": "Hàn Linh… Nàng không trách ta sao? Một trăm năm qua… ta đã biến giấc mơ của chúng ta thành địa ngục…"
      },
      "skin": "loi",
      "skinStage": 4,
      "petId": 65,
      "storyChoice": {
        "flag": "finalChoice",
        "prompt": "[Chương 12 — Đại Kết Cục] Dạ Huyền đã tỉnh ngộ trước dư âm Hàn Linh. Bạn chọn kết thúc nào cho Vạn Linh Giới?",
        "options": [
          {
            "label": "✨ Buông quyền làm chủ — Lập Thiên Khế Vương (TRUE ENDING)",
            "dongTam": 20,
            "val": "true",
            "reply": "12 Thiên Trụ đồng loạt bừng sáng! Hư Không khép lại mãi mãi. Người và Linh Thú tự do song hành!"
          },
          {
            "label": "🛡️ Gánh phong ấn thay Người Gác Thiên Trụ (SECRET ENDING)",
            "dongTam": 30,
            "val": "secret",
            "reply": "Bạn bước vào ánh sáng Thiên Trụ 12. Xích Diễm, Lam Tịch, Thanh Diệp và Tử Điện gạt nước mắt tiếp bước hành trình…"
          },
          {
            "label": "👑 Giữ lại thần lực Hư Không — Bá Chủ Vạn Linh (BAD ENDING)",
            "dongTam": -50,
            "val": "bad",
            "reply": "Cả đại lục cúi đầu im lặng trong nỗi sợ hãi. Hòa bình được giữ bằng xiềng xích của vị Ma Thần mới…"
          }
        ]
      }
    },
    {
      "id": "npc_20_hac_khoi",
      "name": "Đại Chấp Ấn Sứ — Hắc Khôi",
      "faction": "enemy",
      "role": "Tay phải Vô Hồn Đế",
      "chapters": [
        1,
        4,
        12
      ],
      "region": "am",
      "ring": 3,
      "pos": [
        200,
        54
      ],
      "tier": "3->4",
      "level": 58,
      "partner": "Hắc Ưng Xích Thiết (Bị Ấn)",
      "element": "Ám/Lôi",
      "mechanic": "Xiềng Vô Hồn khóa kỹ năng pet, phải phá 2 trụ ấn phụ",
      "dialogues": {
        "intro": "Lòng tin? Nực cười! Một cái Vô Hồn Ấn nặng bằng mười năm tình nghĩa của ngươi đấy, nhóc con!",
        "defeat": "Khụ… Tại sao con thú ấy vẫn nghe lời ngươi dù ta đã khóa linh hồn nó?!"
      },
      "skin": "loi",
      "skinStage": 4,
      "petId": 54
    },
    {
      "id": "npc_21_viem_khoc",
      "name": "Nhật Diệm Tướng Quân — Viêm Khốc",
      "faction": "enemy",
      "role": "Tướng Không Hạm Vô Hồn (Boss Ch.2)",
      "chapters": [
        2
      ],
      "region": "nuoc",
      "ring": 2,
      "pos": [
        300,
        124
      ],
      "tier": "2+",
      "level": 24,
      "partner": "Chim Công Lửa Mặt Trời (Bị Ấn)",
      "element": "Hỏa",
      "mechanic": "Đánh trên lưng Cá Voi, phá 4 xích khóa vây",
      "dialogues": {
        "intro": "Con cá voi khổng lồ này sinh ra là để làm chiến hạm cho Đế Quốc! Hải Tộc hèn nhát các ngươi cứ đứng đó mà nhìn!",
        "defeat": "Không thể nào… Con rồng nước kia dám chống lại cả mặt trời sao?!"
      },
      "skin": "hoa",
      "skinStage": 2,
      "petId": 3
    },
    {
      "id": "npc_22_xich_nha",
      "name": "Hỏa Độc Sư — Xích Nha",
      "faction": "enemy",
      "role": "Kẻ Đốt Rừng Anh Đào (Mấu chốt Ch.3 & Ch.11)",
      "chapters": [
        3,
        11
      ],
      "region": "cay",
      "ring": 3,
      "pos": [
        54,
        200
      ],
      "tier": "2->3",
      "level": 52,
      "partner": "Nhện Anh Đào (Ch.3) / Hỏa Độc Ngô Công (Ch.11)",
      "element": "Hỏa/Độc",
      "mechanic": "Rải biển lửa độc; Ch.11 mở lựa chọn Tha Thứ (True) hay Trả Thù (Bad)",
      "dialogues": {
        "intro": "Hoa đẹp thì đốt mới rực! Con nhện này dưới tay ta còn sắc hơn cả ngàn thanh kiếm!",
        "defeat": "Bắn đi, con bé rừng già! Ta đốt rừng của ngươi rồi — trả thù đi cho giống bọn ta!"
      },
      "skin": "hoa",
      "skinStage": 3,
      "petId": 11,
      "storyChoice": {
        "flag": "forgaveXichNha",
        "prompt": "[Chương 11] Xích Nha đã bại trận quỳ trước mũi tên của Thanh Diệp. Quyết định của bạn:",
        "options": [
          {
            "label": "🕊️ Tha thứ & buộc hắn trồng lại Rừng Anh Đào (+20 Đồng Tâm • Mở True Ending)",
            "dongTam": 20,
            "val": true,
            "reply": "Thanh Diệp hạ cung, ánh thanh quang thuần khiết bùng nở! Cổ Lâm Lộc tiến hóa Vương Linh!"
          },
          {
            "label": "🩸 Ra lệnh kết liễu trả thù (-25 Đồng Tâm • Mở nhánh Bad Ending)",
            "dongTam": -25,
            "val": false,
            "reply": "Mũi tên xuyên qua màn khói. Rừng yên ắng trở lại, nhưng ánh mắt Thanh Diệp phủ một tầng sương lạnh…"
          }
        ]
      }
    },
    {
      "id": "npc_23_vo_dien",
      "name": "Hư Ảnh Thích Khách — Vô Diện",
      "faction": "enemy",
      "role": "Sát Thủ Hư Vực",
      "chapters": [
        4,
        8
      ],
      "region": "am",
      "ring": 3,
      "pos": [
        140,
        62
      ],
      "tier": "3",
      "level": 44,
      "partner": "Hư Vực Dạ Báo",
      "element": "Ám",
      "mechanic": "Tàng hình đánh úp & đặt bẫy hút năng lượng Tuyệt Kỹ",
      "dialogues": {
        "intro": "Thằng nhóc Lôi hệ kia chạy nhanh thật đấy… tiếc là càng nhanh càng sập bẫy sâu.",
        "defeat": "Ngươi đoán được vị trí bóng của ta bằng tiếng thở của con sói à… Đáng gờm."
      },
      "skin": "loi",
      "skinStage": 3,
      "petId": 50
    },
    {
      "id": "npc_24_thiet_cot",
      "name": "Đạo Mộ Đô Đốc — Thiết Cốt",
      "faction": "enemy",
      "role": "Chỉ Huy Đào Lăng Kim Tự Tháp (Boss Ch.5)",
      "chapters": [
        5
      ],
      "region": "tho",
      "ring": 3,
      "pos": [
        200,
        346
      ],
      "tier": "3",
      "level": 38,
      "partner": "Tê Tê Kim Cương (Bị Ấn)",
      "element": "Thổ",
      "mechanic": "Giáp chặn 90% đòn thường — dùng Đồng Tâm phá giáp",
      "dialogues": {
        "intro": "Lịch sử thuộc về kẻ mạnh! Thần binh nằm dưới cát ngàn năm không đánh thì phí lắm!",
        "defeat": "Lớp giáp kim cương bất khả chiến bại… bị hai đòn đánh bình thường hòa làm một phá nát sao?!"
      },
      "skin": "moc",
      "skinStage": 3,
      "petId": 48
    },
    {
      "id": "npc_25_huyen_ta",
      "name": "Ấn Thuật Sư — Huyền Tà",
      "faction": "enemy",
      "role": "Nhà Khoa Học Điên Chế Vô Hồn Ấn",
      "chapters": [
        7,
        9
      ],
      "region": "hoa",
      "ring": 3,
      "pos": [
        346,
        200
      ],
      "tier": "3",
      "level": 50,
      "partner": "Dung Nham Khôi Lỗi (Thần Linh Giả)",
      "element": "Hỏa/Ám",
      "mechanic": "Buff cuồng hóa & kích nổ cột dung nham",
      "dialogues": {
        "intro": "Nhìn con cá chép thảm hại kia đi! Cho ta đóng một cái Ấn, ba giây sau nó thành rồng ngay — sao lại từ chối tiến hóa miễn phí?",
        "defeat": "Vô lý! Số liệu sai ở đâu?! Một con Ấu Linh không có Ấn làm sao tự hóa Thần Long được?!"
      },
      "skin": "hoa",
      "skinStage": 3,
      "petId": 58
    },
    {
      "id": "npc_26_hac_trieu",
      "name": "Hải Tặc Hư Vực — Hắc Triều",
      "faction": "enemy",
      "role": "Kẻ Kích Sóng Thần Long Vực Thủy (Boss Ch.10)",
      "chapters": [
        10
      ],
      "region": "nuoc",
      "ring": 4,
      "pos": [
        364,
        36
      ],
      "tier": "3+",
      "level": 58,
      "partner": "Cổ Long Thủy (Bị Ấn)",
      "element": "Thủy/Ám",
      "mechanic": "Đếm ngược 90s phá Ấn giữa sóng thần",
      "dialogues": {
        "intro": "Hoặc giết con rồng này, hoặc nhìn cả thành phố chết đuối! Xem thứ 'Thiên Khế cao đẹp' của các ngươi cứu được ai!",
        "defeat": "Lũ điên!! Các ngươi thực sự nhảy thẳng vào tâm sóng thần để gỡ Ấn cho một con rồng?!"
      },
      "skin": "thuy",
      "skinStage": 3,
      "petId": 62
    },
    {
      "id": "npc_27_tuyet_vo_tinh",
      "name": "Băng Tâm Nữ Sứ — Tuyết Vô Tình",
      "faction": "enemy",
      "role": "Nữ Tướng Vùng Băng — Đối Trọng Lam Tịch",
      "chapters": [
        6,
        10
      ],
      "region": "bang",
      "ring": 4,
      "pos": [
        36,
        36
      ],
      "tier": "3+",
      "level": 54,
      "partner": "Băng Hoàng Phượng (Bị Ấn)",
      "element": "Băng",
      "mechanic": "Lĩnh vực đóng băng giảm 45% tốc đánh, tạo gương băng phản đòn",
      "dialogues": {
        "intro": "Nước chảy thì gây sóng dữ, băng đóng thì vĩnh viễn bình yên. Lam Tịch, ngươi đang cứu thế giới hay đang kéo dài nỗi đau?",
        "defeat": "Băng của ta… lần đầu tiên tan chảy không phải vì lửa, mà vì hơi ấm trong mắt con phượng hoàng kia."
      },
      "skin": "thuy",
      "skinStage": 3,
      "petId": 64
    },
    {
      "id": "npc_28_thien_loi_gia",
      "name": "Lôi Phạt Chấp Sự — Thiên Lôi Giả",
      "faction": "enemy",
      "role": "Sư Huynh Phản Bội Của Tử Điện",
      "chapters": [
        4,
        9
      ],
      "region": "dien",
      "ring": 4,
      "pos": [
        364,
        36
      ],
      "tier": "3",
      "level": 48,
      "partner": "Hắc Lôi Kỳ Lân (Bị Ấn)",
      "element": "Lôi/Ám",
      "mechanic": "6 cột sét đen khóa sân, đấu tốc độ tay đôi với Tử Điện",
      "dialogues": {
        "intro": "Tử Điện, ngươi vẫn ngu ngốc tin vào 'đồng hành' à? Ta chỉ mất một nén nhang để mạnh hơn mười năm tu luyện của ngươi!",
        "defeat": "Sức mạnh mượn từ Hư Vực… cuối cùng vẫn chậm hơn tia sét của hai kẻ tin tưởng nhau một nhịp…"
      },
      "skin": "loi",
      "skinStage": 3,
      "petId": 60
    },
    {
      "id": "npc_29_vong_ky",
      "name": "Mộng Yểm Sư — Vong Ký",
      "faction": "enemy",
      "role": "Quản Ngục Ký Ức Đỉnh Trăng (Boss Ch.8)",
      "chapters": [
        8
      ],
      "region": "am",
      "ring": 3,
      "pos": [
        200,
        346
      ],
      "tier": "3+",
      "level": 48,
      "partner": "Sói Thiên Hà (Bị Ấn)",
      "element": "Ám",
      "mechanic": "Xóa tên & làm mờ UI đồng đội cho tới khi kích hoạt Đồng Tâm",
      "dialogues": {
        "intro": "Ngươi là ai? Đứa cầm lửa cạnh ngươi tên gì? Khi không còn nhớ nhau nữa, Thiên Khế cũng chỉ là tro bụi!",
        "defeat": "Dù đã quên tên… bàn tay các ngươi vẫn tự đưa ra đỡ đòn cho nhau sao?!"
      },
      "skin": "loi",
      "skinStage": 3,
      "petId": 56
    },
    {
      "id": "npc_30_loi_thiet",
      "name": "Đội Trưởng Lôi Thiết",
      "faction": "enemy",
      "role": "Sĩ Quan Săn Thú Rừng Sấm (Tiểu Boss Ch.1)",
      "chapters": [
        1
      ],
      "region": "dien",
      "ring": 1,
      "pos": [
        212,
        206
      ],
      "tier": "1+",
      "level": 8,
      "partner": "Thiết Khuyển Sấm (Bị Ấn)",
      "element": "Lôi",
      "mechanic": "Tiểu Boss hướng dẫn phá bẫy & phối hợp cùng Ấu Linh",
      "dialogues": {
        "intro": "Con hổ con này bán cho Chấp Ấn Sứ được khối linh thạch! Thằng ranh cầm gậy gỗ kia, biến trước khi gãy xương!",
        "defeat": "Ái! Chờ đấy, Đại Chấp Ấn Sứ ở trên Đền Sấm sẽ nghiền nát cả ngươi lẫn con hổ con!"
      },
      "skin": "loi",
      "skinStage": 1,
      "petId": 14
    },
    {
      "id": "npc_31_loi_hoang_ho",
      "name": "Lôi Hoàng Hổ (Thủ Hộ Đền Sấm)",
      "faction": "neutral",
      "role": "Vương Linh Canh Thiên Trụ 1",
      "chapters": [
        1,
        12
      ],
      "region": "dien",
      "ring": 2,
      "pos": [
        208,
        204
      ],
      "tier": "Vương Linh",
      "level": 45,
      "partner": "Bản thể Vương Linh",
      "element": "Lôi",
      "passive": "Hộ Giá Sấm Sét (Xuất hiện cứu viện ở Vùng Lôi)",
      "dialogues": {
        "intro": "(Gầm vang đau đớn dưới Vô Hồn Ấn): Grrr… Đừng lại gần… ta không điều khiển được móng vuốt nữa!",
        "freed": "Cảm ơn đứa trẻ nghe được tiếng khóc… Hãy chăm sóc con ta. Đường phía trước còn dài."
      },
      "skin": "loi",
      "skinStage": 3,
      "petId": 12
    },
    {
      "id": "npc_32_ngoc_ngac_vuong",
      "name": "Ngọc Ngạc Vương",
      "faction": "neutral",
      "role": "Thủ Hộ Danh Dự Đền Cổ Rêu Ngọc (Boss Ch.6)",
      "chapters": [
        6
      ],
      "region": "cay",
      "ring": 3,
      "pos": [
        200,
        54
      ],
      "tier": "Vương Linh",
      "level": 42,
      "partner": "Bản thể Vương Linh Cổ Đại",
      "element": "Mộc/Thổ",
      "passive": "Trao Ấn Chứng Danh Dự mở Thánh Vực",
      "dialogues": {
        "intro": "Ta không bị ai sai khiến. Ta chỉ muốn biết: kẻ mang Thiên Khế trước mặt ta có xứng đáng bước tiếp hay sẽ trở thành bạo chúa mới?",
        "defeat": "Hào khí sáng ngời, không chút tham lam sở hữu. Đi đi — Thiên Trụ Thứ Sáu công nhận ngươi!"
      },
      "skin": "moc",
      "skinStage": 3,
      "petId": 17
    },
    {
      "id": "npc_33_khe_nguyen_de",
      "name": "Dư Ảnh Khế Nguyên Đế",
      "faction": "neutral",
      "role": "Tổ Tiên Người Chơi — Người Lập Thiên Khế Đầu Tiên",
      "chapters": [
        5,
        8,
        12
      ],
      "region": "tho",
      "ring": 4,
      "pos": [
        36,
        364
      ],
      "tier": "Huyền Thoại",
      "level": 75,
      "partner": "Thái Cổ Khế Thú (Người Gác)",
      "element": "Quang",
      "passive": "Trao Mảnh Ký Ức Hàn Linh đánh thức Vô Hồn Đế",
      "dialogues": {
        "intro": "Hậu duệ của ta… Thiên Khế chưa bao giờ sinh ra để ban quyền thống trị. Nó là chiếc cầu giúp hai giống loài sống sót qua Hư Không.",
        "climax": "Nếu con gặp lại Dạ Huyền, đừng chỉ vung kiếm. Hãy trả lại cho hắn câu trả lời mà ta đã không kịp nói."
      },
      "skin": "loi",
      "skinStage": 4,
      "petId": 66
    },
    {
      "id": "npc_34_ho_ly_bac",
      "name": "Thương Nhân Hồ Ly Bạc",
      "faction": "neutral",
      "role": "Lữ Khách Bí Ẩn Vùng Cấm Địa",
      "chapters": [
        2,
        4,
        6,
        8,
        10
      ],
      "region": "cay",
      "ring": 3,
      "pos": [
        340,
        194
      ],
      "tier": "3",
      "level": 45,
      "partner": "Chồn Túi Không Gian",
      "element": "Phong",
      "passive": "Bán bản đồ kho báu & vật phẩm tiến hóa hiếm",
      "dialogues": {
        "intro": "Hì hì, càng đi xa trung tâm càng lắm kẻ mất mạng — nhưng cũng chỉ ở Cấm Địa mới có hoa tinh thể nở lúc nửa đêm, khách quý mua bản đồ không?",
        "camp": "Bật mí miễn phí nhé: 4 góc bản đồ 400×400 có 4 Đảo Thánh Vực bao quanh bởi nước phát sáng. Đừng tới đó khi chưa đủ Bậc 3!"
      },
      "skin": "moc",
      "skinStage": 3,
      "petId": 3
    },
    {
      "id": "npc_35_tu_dai_co_long",
      "name": "Tứ Đại Cổ Long (Hỏa·Thủy·Mộc·Ám)",
      "faction": "neutral",
      "role": "Bốn Thần Linh Cổ Thủ Hộ 4 Long Vực",
      "chapters": [
        9,
        10,
        11,
        12
      ],
      "region": "hoa",
      "ring": 4,
      "pos": [
        36,
        36
      ],
      "tier": "Thần Linh",
      "level": 72,
      "partner": "Bốn Cổ Long Thần Thú",
      "element": "Đa Hệ",
      "passive": "Tứ Long Hợp Kích (Trợ chiến Pha 2-3 Boss Cuối)",
      "dialogues": {
        "freed": "Bốn cánh long vực rung chuyển vì lời thề không bỏ rơi nhau! Kẻ lập khế, hãy gọi tên chúng ta!"
      },
      "skin": "loi",
      "skinStage": 4,
      "petId": 68
    },
    {
      "id": "npc_36_han_linh",
      "name": "Dư Âm Hàn Linh",
      "faction": "neutral",
      "role": "Thần Linh Bạn Đời Năm Xưa Của Vô Hồn Đế",
      "chapters": [
        12
      ],
      "region": "am",
      "ring": 4,
      "pos": [
        364,
        364
      ],
      "tier": "Thần Linh (Ký ức)",
      "level": 75,
      "partner": "Dạ Huyền (Quá khứ)",
      "element": "Băng/Quang",
      "passive": "Hóa giải Vô Hồn Đế ở Pha 3 trận cuối",
      "dialogues": {
        "climax": "Dạ Huyền… Năm ấy ta chắn đòn Hư Không không phải vì Thiên Khế ép ta. Mà vì ta muốn ngươi được nhìn thấy bình minh thêm một lần nữa."
      },
      "skin": "thuy",
      "skinStage": 4,
      "petId": 64
    }
  ],
  "pet_lore_hooks": [
    {
      "petId": 1,
      "origin": "Rừng Sấm Lôi Phong",
      "chapter": 1,
      "npcLink": "npc_04_tu_dien",
      "lore": "Ấu Linh sinh ra trong đêm 99 tia sét đánh xuống Thiên Trụ 1."
    },
    {
      "petId": 9,
      "origin": "Long Vực Hỏa",
      "chapter": 9,
      "npcLink": "npc_01_xich_diem",
      "lore": "Dòng dõi Hổ Lửa trung thành nhất, chỉ công nhận chủ nhân không sợ chính ngọn lửa của mình."
    },
    {
      "petId": 20,
      "origin": "Đảo Bay Thác Trời",
      "chapter": 2,
      "npcLink": "npc_02_lam_tich",
      "lore": "Hải Long bảo hộ dòng hải lưu trên mây, ghét xiềng xích Vô Hồn Ấn."
    },
    {
      "petId": 13,
      "origin": "Rừng Anh Đào Lụa",
      "chapter": 3,
      "npcLink": "npc_03_thanh_diep",
      "lore": "Linh Thú bảo hộ rừng cổ, thanh kiếm lá chỉ rút ra để che chở mầm sống."
    }
  ]
};
