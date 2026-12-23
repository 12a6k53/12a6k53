/* ==========================================================================
   SPEAKING_DATA — Luyện nói Speaking Tiếng Anh 12 (Global Success, Unit 1–5)
   Trình độ A2–B1, câu ngắn gọn, tự nhiên, dễ học thuộc và dễ phát âm.
   ========================================================================== */

const SPEAKING_DATA = {
    intro: {
        id: 'intro',
        badge: 'Self-Introduction · Bắt đầu phần thi',
        title: 'Giới thiệu bản thân khi vào phòng thi',
        titleEn: 'Good morning/afternoon, teacher! Please introduce yourself.',
        wordCount: '108 words',
        speech: {
            introduction: 'Good morning, teacher. My name is Duc, and I am a twelfth-grade student in class 12A6. I am seventeen years old and I live with my family in Thai Binh.',
            main: 'In my free time, I enjoy listening to English music, playing chess with my friends, and reading short stories. At school, English is one of my favourite subjects because it helps me learn about different cultures and prepare for my future job. I am a friendly and hard-working student, and I always try my best in class.',
        },
        vi: {
            introduction: 'Chào buổi sáng thầy/cô. Em tên là Đức, học sinh lớp 12A6. Em mười bảy tuổi và sống cùng gia đình ở Thái Bình.',
            main: 'Vào thời gian rảnh, em thích nghe nhạc tiếng Anh, chơi cờ vua với bạn bè và đọc truyện ngắn. Ở trường, tiếng Anh là một trong những môn em yêu thích nhất vì nó giúp em tìm hiểu về nhiều nền văn hóa khác nhau và chuẩn bị cho công việc tương lai. Em là một học sinh thân thiện và chăm chỉ, và em luôn cố gắng hết sức trong lớp.',
        },
        tips: [
            'Thay tên, lớp, tuổi và quê quán cho đúng với bản thân bạn.',
            'Cười nhẹ, nhìn vào giám khảo và nói với tốc độ vừa phải.',
            'Nếu cần thêm thời gian suy nghĩ, nói: "That is an interesting question. Let me think for a second."'
        ],
        followups: [
            {
                q: 'What do you like doing after school?',
                a: 'After school, I usually play sports or listen to music to relax. Sometimes I watch short English videos on YouTube to improve my listening skills.',
                vi: 'Sau giờ học, em thường chơi thể thao hoặc nghe nhạc để thư giãn. Đôi khi em xem các video tiếng Anh ngắn trên YouTube để cải thiện kỹ năng nghe.'
            },
            {
                q: 'What is your favourite subject at school? Why?',
                a: 'My favourite subject is English because it is very useful for my future. It also helps me make friends with people from other countries.',
                vi: 'Môn học yêu thích của em là tiếng Anh vì nó rất hữu ích cho tương lai. Nó cũng giúp em kết bạn với mọi người từ các quốc gia khác.'
            },
            {
                q: 'What do you want to do after graduating from high school?',
                a: 'After high school, I want to go to university and study something related to technology or education. I hope to find a good job and help my family.',
                vi: 'Sau khi tốt nghiệp cấp ba, em muốn vào đại học và học ngành liên quan đến công nghệ hoặc giáo dục. Em hy vọng sẽ tìm được công việc tốt và giúp đỡ gia đình.'
            }
        ]
    },

    units: [
        /* ========================= UNIT 1 ========================= */
        {
            id: 'u1',
            num: 1,
            name: 'Unit 1: Life stories we admire',
            viName: 'Những câu chuyện cuộc đời đáng ngưỡng mộ',
            color: 'blue',
            topics: [
                {
                    id: 'u1-t1',
                    question: 'Talk about a famous person you admire.',
                    viQuestion: 'Nói về một người nổi tiếng mà em ngưỡng mộ.',
                    wordCount: '115 words',
                    speech: {
                        introduction: 'Today, I would like to talk about a famous person I really admire. That is General Vo Nguyen Giap, a great Vietnamese hero.',
                        main: 'He was born in Quang Binh province in 1911. When he was young, he worked as a history teacher before joining the army. During his life, he showed great intelligence and courage. For example, he led the Vietnamese army to win the historic Dien Bien Phu victory in 1954. Even though he was very famous, he lived a simple and modest life.',
                        conclusion: 'In conclusion, I admire him because he loved our country deeply. His story inspires me to study hard and never give up on my goals.'
                    },
                    vi: {
                        introduction: 'Hôm nay, em muốn nói về một người nổi tiếng mà em rất ngưỡng mộ. Đó là Đại tướng Võ Nguyên Giáp, một vị anh hùng vĩ đại của Việt Nam.',
                        main: 'Ông sinh ra ở tỉnh Quảng Bình vào năm 1911. Khi còn trẻ, ông từng làm giáo viên dạy lịch sử trước khi tham gia quân đội. Trong suốt cuộc đời, ông đã thể hiện trí tuệ và lòng dũng cảm phi thường. Ví dụ, ông đã lãnh đạo quân đội Việt Nam giành chiến thắng lịch sử Điện Biên Phủ năm 1954. Dù rất nổi tiếng, ông vẫn sống một cuộc đời giản dị và khiêm tốn.',
                        conclusion: 'Tóm lại, em ngưỡng mộ ông vì ông yêu đất nước sâu sắc. Câu chuyện của ông truyền cảm hứng cho em học tập chăm chỉ và không bao giờ từ bỏ mục tiêu.'
                    },
                    followups: [
                        {
                            q: 'What can young people learn from him?',
                            a: 'Young people can learn to be brave, patient, and responsible. We should also love our country and work hard for the future.',
                            vi: 'Giới trẻ có thể học cách dũng cảm, kiên nhẫn và có trách nhiệm. Chúng ta cũng nên yêu đất nước và làm việc chăm chỉ cho tương lai.'
                        },
                        {
                            q: 'Would you like to be famous one day?',
                            a: 'Not really. Being famous brings a lot of pressure. I just want to live a happy life and do useful things for my community.',
                            vi: 'Không hẳn ạ. Nổi tiếng mang lại nhiều áp lực. Em chỉ muốn sống một cuộc đời hạnh phúc và làm những điều có ích cho cộng đồng.'
                        },
                        {
                            q: 'Where do you usually read about famous people?',
                            a: 'I usually read about them in history books, newspapers, or on the Internet. Watching short documentaries is also a great way to learn.',
                            vi: 'Em thường đọc về họ trong sách lịch sử, báo chí hoặc trên Internet. Xem phim tài liệu ngắn cũng là một cách rất hay để học hỏi.'
                        }
                    ]
                },
                {
                    id: 'u1-t2',
                    question: 'Talk about an ordinary person in your life whom you admire.',
                    viQuestion: 'Nói về một người bình thường trong cuộc sống mà em ngưỡng mộ.',
                    wordCount: '112 words',
                    speech: {
                        introduction: 'In my life, the person I admire the most is not a celebrity. It is my mother, a very kind and hard-working woman.',
                        main: 'She gets up early every morning to cook breakfast for our family before going to work. No matter how tired she is, she always listens to me and gives me good advice. For example, when I failed a math test last year, she did not get angry. Instead, she encouraged me to keep trying and study smarter.',
                        conclusion: 'To me, my mother is a real hero. I am thankful for her love, and I hope to become a strong and caring person like her.'
                    },
                    vi: {
                        introduction: 'Trong cuộc sống của em, người em ngưỡng mộ nhất không phải là người nổi tiếng. Đó là mẹ em, một người phụ nữ rất tốt bụng và chăm chỉ.',
                        main: 'Mẹ dậy sớm mỗi sáng để nấu bữa sáng cho cả gia đình trước khi đi làm. Dù mệt mỏi đến đâu, mẹ vẫn luôn lắng nghe em và cho em những lời khuyên hay. Ví dụ, năm ngoái khi em bị điểm kém môn toán, mẹ không hề nổi giận. Thay vào đó, mẹ động viên em tiếp tục cố gắng và học thông minh hơn.',
                        conclusion: 'Đối với em, mẹ là một người hùng thực sự. Em biết ơn tình yêu của mẹ và hy vọng sẽ trở thành người mạnh mẽ, biết quan tâm như mẹ.'
                    },
                    followups: [
                        {
                            q: 'How do you show your love to your mother?',
                            a: 'I help her with housework, such as washing the dishes and cleaning my room. I also try to get good grades to make her proud.',
                            vi: 'Em giúp mẹ làm việc nhà như rửa bát và dọn phòng. Em cũng cố gắng đạt điểm cao để mẹ tự hào.'
                        },
                        {
                            q: 'Do you think ordinary people can inspire others?',
                            a: 'Yes, of course. Kindness and hard work in daily life can inspire people around us every single day.',
                            vi: 'Có chứ ạ. Lòng tốt và sự chăm chỉ trong cuộc sống hằng ngày có thể truyền cảm hứng cho mọi người xung quanh mỗi ngày.'
                        },
                        {
                            q: 'What quality do you admire most in a person?',
                            a: 'I admire honesty the most. When someone is honest, we can trust them and build a strong relationship.',
                            vi: 'Em ngưỡng mộ sự trung thực nhất. Khi ai đó trung thực, ta có thể tin tưởng họ và xây dựng một mối quan hệ bền chặt.'
                        }
                    ]
                },
                {
                    id: 'u1-t3',
                    question: 'Why do people like reading biographies of successful people?',
                    viQuestion: 'Tại sao mọi người thích đọc tiểu sử của những người thành công?',
                    wordCount: '108 words',
                    speech: {
                        introduction: 'Today, many people, especially students, enjoy reading biographies of successful and inspiring figures. There are two main reasons for this.',
                        main: 'First, biographies teach us valuable life lessons. We can see how famous people overcame difficulties and big mistakes to achieve their dreams. For instance, reading about Steve Jobs helps young people understand the importance of creativity and hard work. Second, these stories give us strong motivation. When we feel tired or stressed at school, reading about someone who never gave up makes us feel stronger.',
                        conclusion: 'In short, biographies are both interesting and useful. They show us that success takes time, effort, and strong determination.'
                    },
                    vi: {
                        introduction: 'Ngày nay, nhiều người, đặc biệt là học sinh, thích đọc tiểu sử của những nhân vật thành công và truyền cảm hứng. Có hai lý do chính cho điều này.',
                        main: 'Thứ nhất, tiểu sử dạy chúng ta những bài học cuộc sống quý giá. Chúng ta có thể thấy người nổi tiếng đã vượt qua khó khăn và sai lầm như thế nào để đạt được ước mơ. Ví dụ, đọc về Steve Jobs giúp người trẻ hiểu tầm quan trọng của sự sáng tạo. Thứ hai, những câu chuyện này tạo động lực cho chúng ta. Khi cảm thấy mệt mỏi hay căng thẳng, đọc về một người không bao giờ bỏ cuộc giúp ta thấy mạnh mẽ hơn.',
                        conclusion: 'Tóm lại, tiểu sử vừa thú vị vừa hữu ích. Chúng cho ta thấy rằng thành công cần thời gian, nỗ lực và sự quyết tâm mạnh mẽ.'
                    },
                    followups: [
                        {
                            q: 'Have you ever read a biography? Who was it about?',
                            a: 'Yes, I read a short book about President Ho Chi Minh. I learned a lot about his simple lifestyle and his love for Vietnamese people.',
                            vi: 'Rồi ạ, em đã đọc một cuốn sách ngắn về Chủ tịch Hồ Chí Minh. Em học được nhiều về lối sống giản dị và tình yêu của Người dành cho nhân dân Việt Nam.'
                        },
                        {
                            q: 'Is reading books better than watching videos about life stories?',
                            a: 'Both are good, but books give more details and help improve my imagination. Videos are faster and easier to watch when I am busy.',
                            vi: 'Cả hai đều tốt, nhưng sách cho nhiều chi tiết hơn và giúp phát triển trí tưởng tượng. Video thì nhanh hơn và dễ xem khi em bận.'
                        },
                        {
                            q: 'What does success mean to you?',
                            a: 'To me, success means reaching my goals while still being happy and healthy. It is not only about making a lot of money.',
                            vi: 'Với em, thành công nghĩa là đạt được mục tiêu mà vẫn hạnh phúc và khỏe mạnh. Nó không chỉ là kiếm thật nhiều tiền.'
                        }
                    ]
                },
                {
                    id: 'u1-t4',
                    question: 'What qualities make a person admirable?',
                    viQuestion: 'Những phẩm chất nào khiến một người trở nên đáng ngưỡng mộ?',
                    wordCount: '110 words',
                    speech: {
                        introduction: 'Everyone has their own role model, but admirable people usually share a few important qualities. In my opinion, there are three main ones.',
                        main: 'First, they are hard-working and determined. They do not stop when things get difficult; instead, they keep trying until they succeed. Second, they are kind and willing to help others. For example, many doctors and volunteers spend their time helping poor people in remote areas. Finally, admirable people stay humble even after achieving great success.',
                        conclusion: 'Personally, I think anyone can become admirable if they have these qualities. I am trying to practice them in my daily life.'
                    },
                    vi: {
                        introduction: 'Mỗi người đều có hình mẫu riêng, nhưng những người đáng ngưỡng mộ thường có chung một vài phẩm chất quan trọng. Theo em, có ba phẩm chất chính.',
                        main: 'Thứ nhất, họ chăm chỉ và quyết tâm. Họ không dừng lại khi gặp khó khăn; thay vào đó, họ tiếp tục cố gắng cho đến khi thành công. Thứ hai, họ tốt bụng và sẵn lòng giúp đỡ người khác. Ví dụ, nhiều bác sĩ và tình nguyện viên dành thời gian giúp người nghèo ở vùng sâu vùng xa. Cuối cùng, người đáng ngưỡng mộ luôn khiêm tốn ngay cả sau khi đạt được thành công lớn.',
                        conclusion: 'Cá nhân em nghĩ bất kỳ ai cũng có thể trở nên đáng ngưỡng mộ nếu có những phẩm chất này. Em đang cố gắng rèn luyện chúng trong cuộc sống hằng ngày.'
                    },
                    followups: [
                        {
                            q: 'Do you think celebrities are always good role models?',
                            a: 'Not always. Some celebrities make mistakes, so young people should choose positive actions to follow rather than copying everything they do.',
                            vi: 'Không phải lúc nào cũng vậy. Một số người nổi tiếng cũng mắc sai lầm, nên giới trẻ nên chọn những hành động tích cực để học theo thay vì bắt chước mọi thứ.'
                        },
                        {
                            q: 'Can students be role models for their classmates?',
                            a: 'Yes! A student who studies well, helps friends, and follows school rules is a great role model for others.',
                            vi: 'Có chứ ạ! Một học sinh học tốt, giúp đỡ bạn bè và tuân thủ nội quy trường là một tấm gương tuyệt vời cho người khác.'
                        },
                        {
                            q: 'Which quality do you want to improve in yourself?',
                            a: 'I want to be more patient. Sometimes I get stressed easily, so I am learning to stay calm and take things step by step.',
                            vi: 'Em muốn trở nên kiên nhẫn hơn. Đôi khi em dễ bị căng thẳng, nên em đang học cách giữ bình tĩnh và làm mọi việc từng bước một.'
                        }
                    ]
                }
            ],
            vocab: [
                { w: 'admire', p: 'v', m: 'ngưỡng mộ', ex: 'I really admire people who work hard for their community.' },
                { w: 'biography', p: 'n', m: 'tiểu sử', ex: 'She is reading a biography of a famous Vietnamese writer.' },
                { w: 'achievement', p: 'n', m: 'thành tựu', ex: 'Winning the gold medal was his greatest achievement.' },
                { w: 'devote (to)', p: 'v', m: 'cống hiến (cho)', ex: 'He devoted his whole life to helping poor children.' },
                { w: 'inspire', p: 'v', m: 'truyền cảm hứng', ex: 'My teacher always inspires us to study English better.' },
                { w: 'determine / determined', p: 'adj', m: 'quyết tâm', ex: 'She is determined to pass the university entrance exam.' },
                { w: 'modest / humble', p: 'adj', m: 'khiêm tốn', ex: 'Although he is very rich, he lives a modest life.' },
                { w: 'courage', p: 'n', m: 'lòng dũng cảm', ex: 'The firefighters showed great courage during the rescue.' },
                { w: 'overcome', p: 'v', m: 'vượt qua (khó khăn)', ex: 'He worked hard to overcome many difficulties in his childhood.' },
                { w: 'role model', p: 'n phr', m: 'hình mẫu lý tưởng', ex: 'My older sister is my role model because she is kind and smart.' },
                { w: 'genius', p: 'n', m: 'thiên tài', ex: 'Many people believe Einstein was a scientific genius.' },
                { w: 'give up', p: 'phr v', m: 'từ bỏ', ex: 'Never give up on your dreams even when life is hard.' }
            ]
        },

        /* ========================= UNIT 2 ========================= */
        {
            id: 'u2',
            num: 2,
            name: 'Unit 2: A multicultural world',
            viName: 'Thế giới đa văn hóa',
            color: 'mint',
            topics: [
                {
                    id: 'u2-t1',
                    question: 'Talk about the benefits of living in a multicultural world.',
                    viQuestion: 'Nói về lợi ích của việc sống trong một thế giới đa văn hóa.',
                    wordCount: '116 words',
                    speech: {
                        introduction: 'Today, our world is becoming more multicultural than ever before. I believe this brings many wonderful benefits to everyone.',
                        main: 'First, we have a great chance to enjoy different cultures, foods, and festivals. For example, in Vietnam, young people can easily try Japanese sushi, Korean kimchi, or Italian pizza right in their hometown. Second, living with people from diverse backgrounds makes us more open-minded and respectful. We learn to understand different customs and avoid judging others. In addition, learning foreign languages becomes easier and more useful for study and work.',
                        conclusion: 'To sum up, a multicultural world makes life richer and more interesting. We should respect all cultures while still being proud of our own identity.'
                    },
                    vi: {
                        introduction: 'Ngày nay, thế giới của chúng ta ngày càng trở nên đa văn hóa hơn bao giờ hết. Em tin rằng điều này mang lại nhiều lợi ích tuyệt vời cho mọi người.',
                        main: 'Thứ nhất, chúng ta có cơ hội tuyệt vời để trải nghiệm nhiều nền văn hóa, món ăn và lễ hội khác nhau. Ví dụ, ở Việt Nam, giới trẻ có thể dễ dàng thử sushi Nhật Bản, kimchi Hàn Quốc hay pizza Ý ngay tại quê mình. Thứ hai, sống cùng những người đến từ nhiều nền văn hóa giúp chúng ta cởi mở và tôn trọng hơn. Chúng ta học cách hiểu các phong tục khác nhau và tránh phán xét người khác. Ngoài ra, việc học ngoại ngữ cũng trở nên dễ dàng và hữu ích hơn cho học tập và công việc.',
                        conclusion: 'Tóm lại, một thế giới đa văn hóa làm cuộc sống phong phú và thú vị hơn. Chúng ta nên tôn trọng mọi nền văn hóa nhưng vẫn tự hào về bản sắc của chính mình.'
                    },
                    followups: [
                        {
                            q: 'Which foreign culture would you like to learn more about?',
                            a: 'I would like to learn more about Japanese culture because I love their food, polite manners, and beautiful festivals.',
                            vi: 'Em muốn tìm hiểu thêm về văn hóa Nhật Bản vì em yêu thích ẩm thực, cách cư xử lịch sự và các lễ hội đẹp của họ.'
                        },
                        {
                            q: 'Is there any disadvantage of multiculturalism?',
                            a: 'Sometimes people may face culture shock or misunderstandings because of different customs. However, patience and respect can solve these problems.',
                            vi: 'Đôi khi mọi người có thể gặp sốc văn hóa hoặc hiểu lầm do khác biệt phong tục. Tuy nhiên, sự kiên nhẫn và tôn trọng có thể giải quyết những vấn đề này.'
                        },
                        {
                            q: 'How do young Vietnamese people experience other cultures?',
                            a: 'Most young people learn about other cultures through the Internet, foreign movies, music like K-pop, and international food restaurants.',
                            vi: 'Hầu hết giới trẻ tìm hiểu văn hóa nước khác qua Internet, phim nước ngoài, âm nhạc như K-pop và các nhà hàng món ăn quốc tế.'
                        }
                    ]
                },
                {
                    id: 'u2-t2',
                    question: 'Talk about a traditional Vietnamese festival you like.',
                    viQuestion: 'Nói về một lễ hội truyền thống Việt Nam mà em thích.',
                    wordCount: '114 words',
                    speech: {
                        introduction: 'Vietnam has many colourful festivals, and my favourite one is the Tet Holiday, also known as Lunar New Year.',
                        main: 'Tet usually happens in late January or February. Before Tet, my family cleans and decorates the house with peach blossoms and kumquat trees. During the holiday, we wear nice clothes, visit relatives, and enjoy traditional food like banh chung. Children are always excited because they receive lucky money from adults. For me, the best part of Tet is spending warm time together with my whole family.',
                        conclusion: 'In conclusion, Tet is not only a fun celebration but also an important part of Vietnamese cultural identity. I look forward to it every year.'
                    },
                    vi: {
                        introduction: 'Việt Nam có nhiều lễ hội đầy màu sắc, và lễ hội em thích nhất là Tết Nguyên Đán.',
                        main: 'Tết thường diễn ra vào cuối tháng Một hoặc tháng Hai. Trước Tết, gia đình em dọn dẹp và trang trí nhà cửa bằng hoa đào và cây quất. Trong dịp lễ, chúng em mặc quần áo đẹp, thăm họ hàng và thưởng thức món ăn truyền thống như bánh chưng. Trẻ em luôn hào hứng vì được nhận tiền lì xì từ người lớn. Với em, điều tuyệt vời nhất của Tết là được quây quần ấm áp bên cả gia đình.',
                        conclusion: 'Tóm lại, Tết không chỉ là một dịp lễ vui vẻ mà còn là một phần quan trọng của bản sắc văn hóa Việt Nam. Năm nào em cũng mong chờ Tết đến.'
                    },
                    followups: [
                        {
                            q: 'Do you prefer celebrating Tet or Halloween?',
                            a: 'I definitely prefer Tet because it is about family reunion and our own traditions. Halloween is fun too, especially for young people.',
                            vi: 'Em chắc chắn thích Tết hơn vì đó là dịp sum họp gia đình và truyền thống của dân tộc. Halloween cũng vui, đặc biệt là với giới trẻ.'
                        },
                        {
                            q: 'Should we keep celebrating traditional festivals?',
                            a: 'Yes, of course. Traditional festivals help us remember our history and stay connected with our grandparents and community.',
                            vi: 'Có chứ ạ. Lễ hội truyền thống giúp chúng ta nhớ về lịch sử và gắn kết với ông bà, cộng đồng.'
                        },
                        {
                            q: 'What is your favourite Tet food?',
                            a: 'I love banh chung the most, especially when my mother fries it until it is crispy. It tastes delicious!',
                            vi: 'Em thích bánh chưng nhất, đặc biệt là khi mẹ rán giòn lên. Nó ngon tuyệt!'
                        }
                    ]
                },
                {
                    id: 'u2-t3',
                    question: 'How can we preserve our cultural identity in a globalised world?',
                    viQuestion: 'Chúng ta có thể giữ gìn bản sắc văn hóa như thế nào trong thế giới toàn cầu hóa?',
                    wordCount: '112 words',
                    speech: {
                        introduction: 'In a globalised world, foreign cultures are very popular. However, I think preserving our own cultural identity is very important.',
                        main: 'First, families and schools should teach young people about traditional customs, history, and festivals. For example, students can join cultural clubs or wear ao dai on special school days. Second, we should feel proud to speak our mother tongue and eat traditional Vietnamese food. Finally, young people can share our culture on social media by posting videos about Vietnamese dishes, music, or tourist places.',
                        conclusion: 'In short, we should enjoy learning about the world, but we must never forget where we come from.'
                    },
                    vi: {
                        introduction: 'Trong một thế giới toàn cầu hóa, văn hóa nước ngoài rất phổ biến. Tuy nhiên, em nghĩ việc giữ gìn bản sắc văn hóa của chính mình là rất quan trọng.',
                        main: 'Thứ nhất, gia đình và nhà trường nên dạy giới trẻ về phong tục truyền thống, lịch sử và lễ hội. Ví dụ, học sinh có thể tham gia câu lạc bộ văn hóa hoặc mặc áo dài vào những ngày đặc biệt của trường. Thứ hai, chúng ta nên tự hào khi nói tiếng mẹ đẻ và ăn món ăn truyền thống Việt Nam. Cuối cùng, giới trẻ có thể chia sẻ văn hóa nước mình lên mạng xã hội bằng cách đăng video về món ăn, âm nhạc hay địa điểm du lịch Việt Nam.',
                        conclusion: 'Tóm lại, chúng ta nên thích thú tìm hiểu về thế giới, nhưng không bao giờ được quên cội nguồn của mình.'
                    },
                    followups: [
                        {
                            q: 'Is wearing traditional clothes like ao dai still important today?',
                            a: 'Yes, it is. Wearing ao dai on special occasions shows respect for our culture and looks very graceful and beautiful.',
                            vi: 'Có ạ. Mặc áo dài vào những dịp đặc biệt thể hiện sự tôn trọng với văn hóa và trông rất duyên dáng, đẹp mắt.'
                        },
                        {
                            q: 'Can social media help protect traditional culture?',
                            a: 'Yes. Short videos on TikTok or YouTube help both Vietnamese people and foreigners discover our traditional music, crafts, and food.',
                            vi: 'Có ạ. Các video ngắn trên TikTok hoặc YouTube giúp cả người Việt và người nước ngoài khám phá âm nhạc, nghề thủ công và ẩm thực truyền thống của ta.'
                        },
                        {
                            q: 'What is one thing about Vietnamese culture you are most proud of?',
                            a: 'I am most proud of our food and hospitality. Vietnamese dishes are fresh and healthy, and people are always friendly to guests.',
                            vi: 'Em tự hào nhất về ẩm thực và lòng hiếu khách. Món ăn Việt Nam tươi ngon, lành mạnh và con người luôn thân thiện với khách.'
                        }
                    ]
                },
                {
                    id: 'u2-t4',
                    question: 'What is culture shock, and how can people deal with it?',
                    viQuestion: 'Sốc văn hóa là gì và mọi người có thể đối phó với nó như thế nào?',
                    wordCount: '110 words',
                    speech: {
                        introduction: 'When people travel or move to a new country, they often experience culture shock. It means feeling confused or uncomfortable with unfamiliar customs and lifestyles.',
                        main: 'There are several simple ways to deal with it. First, we should read about the local culture and rules before arriving. For example, learning basic greetings or table manners can help us avoid mistakes. Second, we should stay open-minded and ask local friends for advice when we feel unsure. Finally, keeping in touch with family back home makes us feel less lonely.',
                        conclusion: 'In my opinion, culture shock is normal and temporary. With patience and respect, we can quickly adapt and enjoy the new culture.'
                    },
                    vi: {
                        introduction: 'Khi mọi người đi du lịch hoặc chuyển đến một quốc gia mới, họ thường trải qua sốc văn hóa. Điều đó có nghĩa là cảm thấy bối rối hoặc không thoải mái với những phong tục và lối sống xa lạ.',
                        main: 'Có một vài cách đơn giản để đối phó với nó. Thứ nhất, chúng ta nên đọc về văn hóa và quy tắc địa phương trước khi đến nơi. Ví dụ, học vài câu chào cơ bản hay phép lịch sự trên bàn ăn có thể giúp tránh sai lầm. Thứ hai, chúng ta nên cởi mở và hỏi bạn bè địa phương lời khuyên khi chưa chắc chắn. Cuối cùng, giữ liên lạc với gia đình ở quê nhà giúp ta đỡ cô đơn hơn.',
                        conclusion: 'Theo ý kiến của em, sốc văn hóa là điều bình thường và tạm thời. Với sự kiên nhẫn và tôn trọng, ta có thể nhanh chóng thích nghi và tận hưởng nền văn hóa mới.'
                    },
                    followups: [
                        {
                            q: 'Have you ever tried foreign food that tasted strange to you?',
                            a: 'Yes, I tried raw salmon sushi for the first time last year. It felt strange at first, but now I actually like it.',
                            vi: 'Rồi ạ, năm ngoái em thử sushi cá hồi sống lần đầu tiên. Lúc đầu thấy lạ, nhưng giờ em lại thích.'
                        },
                        {
                            q: 'What advice would you give to a foreign tourist visiting Vietnam?',
                            a: 'I would tell them to try our street food, be careful when crossing the road, and enjoy talking with friendly local people.',
                            vi: 'Em sẽ khuyên họ thử ẩm thực đường phố, cẩn thận khi sang đường và vui vẻ trò chuyện với người dân địa phương thân thiện.'
                        },
                        {
                            q: 'Is it important to learn basic phrases of the local language when travelling?',
                            a: 'Yes! Simple words like "hello" and "thank you" show respect and make local people happy to help you.',
                            vi: 'Có chứ ạ! Những từ đơn giản như "xin chào" và "cảm ơn" thể hiện sự tôn trọng và khiến người dân địa phương vui lòng giúp đỡ bạn.'
                        }
                    ]
                }
            ],
            vocab: [
                { w: 'multicultural', p: 'adj', m: 'đa văn hóa', ex: 'London is a multicultural city with people from all over the world.' },
                { w: 'cultural identity', p: 'n phr', m: 'bản sắc văn hóa', ex: 'Traditional festivals help us keep our cultural identity.' },
                { w: 'custom', p: 'n', m: 'phong tục', ex: 'Giving lucky money at Tet is a lovely Vietnamese custom.' },
                { w: 'diversity', p: 'n', m: 'sự đa dạng', ex: 'Cultural diversity makes our society more interesting.' },
                { w: 'culture shock', p: 'n phr', m: 'sốc văn hóa', ex: 'Many international students face culture shock in their first month.' },
                { w: 'open-minded', p: 'adj', m: 'cởi mở', ex: 'Travelling abroad helps young people become more open-minded.' },
                { w: 'cuisine / dish', p: 'n', m: 'ẩm thực / món ăn', ex: 'Vietnamese cuisine is famous for being fresh and delicious.' },
                { w: 'origin', p: 'n', m: 'nguồn gốc', ex: 'Do you know the origin of the Mid-Autumn Festival?' },
                { w: 'preserve', p: 'v', m: 'bảo tồn, giữ gìn', ex: 'We should preserve our traditional music for future generations.' },
                { w: 'globalisation', p: 'n', m: 'toàn cầu hóa', ex: 'Globalisation makes it easier to share ideas across countries.' },
                { w: 'festivity / celebration', p: 'n', m: 'lễ hội / lễ kỷ niệm', ex: 'The streets are full of lights during the New Year celebration.' },
                { w: 'respect', p: 'v / n', m: 'tôn trọng', ex: 'We should respect people from different cultural backgrounds.' }
            ]
        },

        /* ========================= UNIT 3 ========================= */
        {
            id: 'u3',
            num: 3,
            name: 'Unit 3: Green living',
            viName: 'Sống xanh',
            color: 'teal',
            topics: [
                {
                    id: 'u3-t1',
                    question: 'What can students do to live a greener life at school?',
                    viQuestion: 'Học sinh có thể làm gì để sống xanh hơn ở trường?',
                    wordCount: '115 words',
                    speech: {
                        introduction: 'Protecting the environment starts with small daily actions. I think students can easily live a greener life at school.',
                        main: 'First, we should reduce single-use plastic. For example, we can bring our own reusable water bottles and lunch boxes instead of buying plastic cups every day. Second, we should save electricity and water in the classroom by turning off lights, fans, and air conditioners when we leave. Third, students can sort rubbish into recycling bins and join tree-planting activities organized by the school.',
                        conclusion: 'In conclusion, these actions are very simple, but if every student does them together, our school will become much cleaner and greener.'
                    },
                    vi: {
                        introduction: 'Bảo vệ môi trường bắt đầu từ những hành động nhỏ hằng ngày. Em nghĩ học sinh có thể dễ dàng sống xanh hơn ngay tại trường học.',
                        main: 'Thứ nhất, chúng ta nên giảm đồ nhựa dùng một lần. Ví dụ, ta có thể mang bình nước cá nhân và hộp cơm tái sử dụng thay vì mua cốc nhựa mỗi ngày. Thứ hai, ta nên tiết kiệm điện và nước trong lớp học bằng cách tắt đèn, quạt và điều hòa khi rời đi. Thứ ba, học sinh có thể phân loại rác vào thùng tái chế và tham gia các hoạt động trồng cây do nhà trường tổ chức.',
                        conclusion: 'Tóm lại, những hành động này rất đơn giản, nhưng nếu mọi học sinh cùng thực hiện, trường của chúng ta sẽ trở nên sạch sẽ và xanh hơn nhiều.'
                    },
                    followups: [
                        {
                            q: 'Do you bring a reusable water bottle to school?',
                            a: 'Yes, I do. I bring my own bottle every day because it saves money and reduces plastic waste.',
                            vi: 'Có ạ. Em mang bình nước riêng mỗi ngày vì nó tiết kiệm tiền và giảm rác thải nhựa.'
                        },
                        {
                            q: 'How can schools encourage students to recycle more?',
                            a: 'Schools can put colourful recycling bins in every hallway and give small prizes to classes that recycle the most.',
                            vi: 'Nhà trường có thể đặt thùng rác tái chế nhiều màu ở mỗi hành lang và tặng giải thưởng nhỏ cho các lớp tái chế tốt nhất.'
                        },
                        {
                            q: 'Is it difficult to stop using plastic bags?',
                            a: 'It can be a bit hard at first, but once you remember to carry a cloth bag, it becomes an easy habit.',
                            vi: 'Lúc đầu có thể hơi khó một chút, nhưng khi đã nhớ mang theo túi vải thì nó trở thành một thói quen rất dễ dàng.'
                        }
                    ]
                },
                {
                    id: 'u3-t2',
                    question: 'Why is reducing plastic waste important?',
                    viQuestion: 'Tại sao việc giảm rác thải nhựa lại quan trọng?',
                    wordCount: '112 words',
                    speech: {
                        introduction: 'Plastic waste is one of the biggest environmental problems in the world today. Reducing it is very important for two main reasons.',
                        main: 'First, plastic takes hundreds of years to decompose, so it pollutes our land, rivers, and oceans. Many sea animals, such as turtles and fish, die because they accidentally eat plastic bags. Second, burning plastic releases harmful smoke into the air, which damages human health and causes climate change. By using less plastic and recycling more, we can protect both nature and ourselves.',
                        conclusion: 'Therefore, I believe everyone should say no to single-use plastics. Even small changes at home can make a big difference.'
                    },
                    vi: {
                        introduction: 'Rác thải nhựa là một trong những vấn đề môi trường lớn nhất trên thế giới hiện nay. Việc giảm thiểu nó rất quan trọng vì hai lý do chính.',
                        main: 'Thứ nhất, nhựa mất hàng trăm năm để phân hủy, vì vậy nó gây ô nhiễm đất, sông và đại dương. Nhiều động vật biển như rùa và cá bị chết do vô tình ăn phải túi nhựa. Thứ hai, đốt nhựa thải ra khói độc hại vào không khí, gây hại cho sức khỏe con người và biến đổi khí hậu. Bằng cách dùng ít nhựa hơn và tái chế nhiều hơn, chúng ta có thể bảo vệ cả thiên nhiên và chính mình.',
                        conclusion: 'Vì vậy, em tin rằng mọi người nên nói không với đồ nhựa dùng một lần. Ngay cả những thay đổi nhỏ ở nhà cũng có thể tạo nên sự khác biệt lớn.'
                    },
                    followups: [
                        {
                            q: 'What can people use instead of plastic bags?',
                            a: 'People can use cloth bags, paper bags, or baskets when they go shopping. They are strong and much better for the environment.',
                            vi: 'Mọi người có thể dùng túi vải, túi giấy hoặc giỏ khi đi mua sắm. Chúng bền và tốt cho môi trường hơn nhiều.'
                        },
                        {
                            q: 'Do you think the government should ban plastic straws?',
                            a: 'Yes, I support that idea. People can use paper, bamboo, or metal straws instead, or just drink without a straw.',
                            vi: 'Có ạ, em ủng hộ ý tưởng đó. Mọi người có thể dùng ống hút giấy, tre hoặc inox thay thế, hoặc uống trực tiếp không cần ống hút.'
                        },
                        {
                            q: 'What eco-friendly habit do you practice at home?',
                            a: 'At home, my family turns off electrical appliances when not in use and sorts plastic bottles for recycling.',
                            vi: 'Ở nhà, gia đình em tắt các thiết bị điện khi không sử dụng và phân loại chai nhựa để tái chế.'
                        }
                    ]
                },
                {
                    id: 'u3-t3',
                    question: 'Talk about a green habit you have developed.',
                    viQuestion: 'Nói về một thói quen sống xanh mà em đã hình thành.',
                    wordCount: '109 words',
                    speech: {
                        introduction: 'Last year, I decided to adopt a green habit to help the environment. I started using a cloth bag whenever I go shopping.',
                        main: 'Before that, I used to take many free plastic bags at the supermarket and throw them away after one use. One day, I watched a video about plastic pollution in the ocean and felt really sad. Now, I always keep a small folded cloth bag in my backpack. Whenever I buy snacks, books, or fruit, I put them inside it. It is light, cheap, and very convenient.',
                        conclusion: 'I feel proud of this small habit. I hope more friends will try it so we can create less waste together.'
                    },
                    vi: {
                        introduction: 'Năm ngoái, em quyết định hình thành một thói quen sống xanh để bảo vệ môi trường. Em bắt đầu dùng túi vải mỗi khi đi mua sắm.',
                        main: 'Trước đó, em hay lấy rất nhiều túi nilon miễn phí ở siêu thị rồi vứt đi sau một lần dùng. Một ngày nọ, em xem được video về ô nhiễm nhựa ở đại dương và cảm thấy rất buồn. Giờ đây, em luôn để sẵn một chiếc túi vải nhỏ gấp gọn trong ba lô. Mỗi khi mua đồ ăn vặt, sách hay trái cây, em đều cho vào đó. Nó nhẹ, rẻ và rất tiện lợi.',
                        conclusion: 'Em cảm thấy tự hào về thói quen nhỏ này. Em hy vọng nhiều bạn bè sẽ thử làm theo để chúng ta cùng giảm bớt rác thải.'
                    },
                    followups: [
                        {
                            q: 'How long did it take you to build this habit?',
                            a: 'It took about two or three weeks. At first, I sometimes forgot the bag, so I put a reminder on my phone.',
                            vi: 'Mất khoảng hai đến ba tuần ạ. Lúc đầu đôi khi em quên túi, nên em đã đặt nhắc nhở trên điện thoại.'
                        },
                        {
                            q: 'Did your family join you in this habit?',
                            a: 'Yes, my mother liked the idea and bought several cloth bags for the whole family to use at the market.',
                            vi: 'Có ạ, mẹ em rất thích ý tưởng đó và đã mua vài chiếc túi vải cho cả nhà mang đi chợ.'
                        },
                        {
                            q: 'What other green habit would you like to try next?',
                            a: 'I would like to ride my bicycle more often instead of asking my parents to drive me to nearby places.',
                            vi: 'Em muốn đi xe đạp thường xuyên hơn thay vì nhờ bố mẹ chở đến những nơi gần nhà.'
                        }
                    ]
                },
                {
                    id: 'u3-t4',
                    question: 'Should people use public transport more often to protect the environment?',
                    viQuestion: 'Mọi người có nên sử dụng phương tiện công cộng thường xuyên hơn để bảo vệ môi trường không?',
                    wordCount: '112 words',
                    speech: {
                        introduction: 'In my opinion, yes, people should use public transport more often. It is a smart way to keep our cities clean and green.',
                        main: 'First, buses and trains carry many passengers at the same time, so there are fewer cars and motorbikes on the road. This helps reduce air pollution and carbon emissions greatly. Second, using public transport can lower traffic jams during rush hours, making travel safer and calmer. In addition, it is much cheaper than driving your own car and paying for fuel or parking.',
                        conclusion: 'In conclusion, choosing public transport benefits both our planet and our wallet. If the bus system improves, even more people will use it.'
                    },
                    vi: {
                        introduction: 'Theo em, có ạ, mọi người nên sử dụng phương tiện công cộng thường xuyên hơn. Đó là cách thông minh để giữ thành phố sạch và xanh.',
                        main: 'Thứ nhất, xe buýt và tàu hỏa chở được nhiều hành khách cùng lúc nên sẽ có ít ô tô và xe máy trên đường hơn. Điều này giúp giảm ô nhiễm không khí và khí thải carbon rất nhiều. Thứ hai, đi phương tiện công cộng có thể giảm kẹt xe vào giờ cao điểm, giúp việc đi lại an toàn và thoải mái hơn. Ngoài ra, nó còn rẻ hơn nhiều so với tự lái ô tô và trả tiền xăng hay gửi xe.',
                        conclusion: 'Tóm lại, chọn phương tiện công cộng có lợi cho cả hành tinh lẫn túi tiền của chúng ta. Nếu hệ thống xe buýt được cải thiện, sẽ càng có nhiều người sử dụng.'
                    },
                    followups: [
                        {
                            q: 'How do you usually go to school?',
                            a: 'I usually ride my electric bike to school. It is fast, convenient, and does not produce dirty smoke.',
                            vi: 'Em thường đi xe đạp điện đến trường. Nó nhanh, tiện lợi và không thải khói bụi.'
                        },
                        {
                            q: 'Why do some people still prefer motorbikes or cars?',
                            a: 'Because they are more flexible and save time. Buses sometimes arrive late or get very crowded during rush hour.',
                            vi: 'Vì chúng linh hoạt hơn và tiết kiệm thời gian. Xe buýt đôi khi đến muộn hoặc rất đông vào giờ cao điểm.'
                        },
                        {
                            q: 'What makes a bus system attractive to young people?',
                            a: 'Clean, air-conditioned electric buses with free Wi-Fi and accurate arrival times on an app would attract more students.',
                            vi: 'Những chuyến xe buýt điện sạch sẽ, có điều hòa, Wi-Fi miễn phí và báo giờ đến chính xác qua ứng dụng sẽ thu hút nhiều học sinh hơn.'
                        }
                    ]
                }
            ],
            vocab: [
                { w: 'eco-friendly', p: 'adj', m: 'thân thiện với môi trường', ex: 'We should buy more eco-friendly products made from bamboo.' },
                { w: 'single-use', p: 'adj', m: 'dùng một lần', ex: 'Try to avoid single-use plastic cups and straws.' },
                { w: 'reusable', p: 'adj', m: 'có thể tái sử dụng', ex: 'I always carry a reusable water bottle to school.' },
                { w: 'recycle', p: 'v', m: 'tái chế', ex: 'Remember to recycle paper, glass, and metal cans.' },
                { w: 'decompose', p: 'v', m: 'phân hủy', ex: 'Plastic bags take hundreds of years to decompose.' },
                { w: 'carbon footprint', p: 'n phr', m: 'dấu chân carbon (lượng khí thải)', ex: 'Riding a bike helps reduce your carbon footprint.' },
                { w: 'compost', p: 'n / v', m: 'phân hữu cơ / ủ phân', ex: 'We can turn food waste into compost for the garden.' },
                { w: 'waste', p: 'n / v', m: 'rác thải / lãng phí', ex: 'Do not waste electricity by leaving the lights on.' },
                { w: 'cut down on', p: 'phr v', m: 'cắt giảm', ex: 'Our school wants to cut down on paper waste.' },
                { w: 'sustainable', p: 'adj', m: 'bền vững', ex: 'Solar energy is a sustainable source of power.' },
                { w: 'pollution', p: 'n', m: 'sự ô nhiễm', ex: 'Air pollution is a serious problem in big cities.' },
                { w: 'sort rubbish', p: 'v phr', m: 'phân loại rác', ex: 'Students should sort rubbish into different bins.' }
            ]
        },

        /* ========================= UNIT 4 ========================= */
        {
            id: 'u4',
            num: 4,
            name: 'Unit 4: Urbanisation',
            viName: 'Đô thị hóa',
            color: 'amber',
            topics: [
                {
                    id: 'u4-t1',
                    question: 'What are the advantages of living in a big city?',
                    viQuestion: 'Những lợi ích của việc sống ở thành phố lớn là gì?',
                    wordCount: '115 words',
                    speech: {
                        introduction: 'More and more people are moving to big cities today. Living in urban areas offers several clear advantages.',
                        main: 'First, cities provide better job opportunities and higher salaries. Young people can find many kinds of jobs in offices, shops, or technology companies. Second, cities have modern facilities such as good hospitals, big universities, and convenient public transport. For example, students can access better libraries and English centres easily. Finally, city life is lively and exciting with many cinemas, parks, and shopping malls for entertainment.',
                        conclusion: 'Overall, I think big cities are great places for young people to study, work, and build their future.'
                    },
                    vi: {
                        introduction: 'Ngày càng có nhiều người chuyển đến các thành phố lớn. Sống ở khu vực đô thị mang lại một số lợi ích rõ rệt.',
                        main: 'Thứ nhất, thành phố cung cấp nhiều cơ hội việc làm tốt hơn và mức lương cao hơn. Giới trẻ có thể tìm thấy nhiều loại công việc ở văn phòng, cửa hàng hay công ty công nghệ. Thứ hai, thành phố có cơ sở vật chất hiện đại như bệnh viện tốt, trường đại học lớn và giao thông công cộng tiện lợi. Ví dụ, học sinh có thể dễ dàng tiếp cận thư viện tốt và trung tâm tiếng Anh. Cuối cùng, cuộc sống thành thị sôi động và thú vị với nhiều rạp chiếu phim, công viên và trung tâm thương mại để giải trí.',
                        conclusion: 'Nhìn chung, em nghĩ các thành phố lớn là nơi tuyệt vời để giới trẻ học tập, làm việc và xây dựng tương lai.'
                    },
                    followups: [
                        {
                            q: 'Do you want to live in a big city when you grow up?',
                            a: 'Yes, I would like to live in a big city for work after university. Later, I might enjoy a quieter place.',
                            vi: 'Có ạ, em muốn sống ở thành phố lớn để làm việc sau khi tốt nghiệp đại học. Sau này, có thể em sẽ thích một nơi yên tĩnh hơn.'
                        },
                        {
                            q: 'What is the most famous big city in your country?',
                            a: 'Hanoi and Ho Chi Minh City are the two most famous cities. Hanoi has a rich history, while Ho Chi Minh City is very modern and busy.',
                            vi: 'Hà Nội và Thành phố Hồ Chí Minh là hai thành phố nổi tiếng nhất. Hà Nội giàu lịch sử, còn TP.HCM rất hiện đại và nhộn nhịp.'
                        },
                        {
                            q: 'Is life in a big city stressful?',
                            a: 'Yes, sometimes. Everything moves very fast, and the cost of living, such as housing and food, is quite high.',
                            vi: 'Đôi khi có ạ. Mọi thứ diễn ra rất nhanh, và chi phí sinh hoạt như nhà ở và ăn uống khá cao.'
                        }
                    ]
                },
                {
                    id: 'u4-t2',
                    question: 'What problems does rapid urbanisation cause?',
                    viQuestion: 'Đô thị hóa nhanh chóng gây ra những vấn đề gì?',
                    wordCount: '114 words',
                    speech: {
                        introduction: 'Rapid urbanisation brings economic growth, but it also creates several serious problems for big cities.',
                        main: 'First, traffic congestion happens every single day, especially during rush hours. There are too many motorbikes and cars, so people waste a lot of time on the road. Second, air and noise pollution get much worse, which harms people\'s health. Third, the high number of residents puts heavy pressure on housing and public services. For example, many low-income workers struggle to find affordable apartments, and local schools become overcrowded.',
                        conclusion: 'In my view, governments should plan cities more carefully and invest in green transport to solve these challenges.'
                    },
                    vi: {
                        introduction: 'Đô thị hóa nhanh chóng mang lại tăng trưởng kinh tế, nhưng nó cũng tạo ra một số vấn đề nghiêm trọng cho các thành phố lớn.',
                        main: 'Thứ nhất, kẹt xe xảy ra hằng ngày, đặc biệt vào giờ cao điểm. Có quá nhiều xe máy và ô tô nên người dân mất rất nhiều thời gian trên đường. Thứ hai, ô nhiễm không khí và tiếng ồn trở nên tệ hơn, gây hại cho sức khỏe. Thứ ba, số lượng cư dân quá đông gây áp lực lớn lên nhà ở và dịch vụ công. Ví dụ, nhiều công nhân thu nhập thấp chật vật tìm căn hộ giá phải chăng, và trường học trở nên quá tải.',
                        conclusion: 'Theo quan điểm của em, chính quyền nên quy hoạch thành phố cẩn thận hơn và đầu tư vào giao thông xanh để giải quyết những thách thức này.'
                    },
                    followups: [
                        {
                            q: 'How can cities reduce traffic jams?',
                            a: 'Cities can build better subway and bus systems, widen narrow roads, and encourage people to cycle or carpool.',
                            vi: 'Thành phố có thể xây hệ thống tàu điện ngầm và xe buýt tốt hơn, mở rộng đường hẹp và khuyến khích người dân đạp xe hoặc đi chung xe.'
                        },
                        {
                            q: 'Why is housing so expensive in big cities?',
                            a: 'Because too many people want to live there while land is limited. High demand pushes rent and house prices up.',
                            vi: 'Vì quá nhiều người muốn sống ở đó trong khi đất đai có hạn. Nhu cầu cao đẩy giá thuê và giá nhà tăng lên.'
                        },
                        {
                            q: 'What can be done to reduce air pollution in cities?',
                            a: 'We can plant more trees along streets, use electric buses, and move noisy factories outside city centres.',
                            vi: 'Chúng ta có thể trồng thêm cây dọc các con đường, dùng xe buýt điện và di dời các nhà máy ồn ào ra ngoài trung tâm thành phố.'
                        }
                    ]
                },
                {
                    id: 'u4-t3',
                    question: 'Compare living in the city and living in the countryside.',
                    viQuestion: 'So sánh cuộc sống ở thành phố và cuộc sống ở nông thôn.',
                    wordCount: '112 words',
                    speech: {
                        introduction: 'Living in the city and living in the countryside are very different. Each place has its own good and bad points.',
                        main: 'The city is modern and convenient with better jobs, schools, and entertainment. However, it is often crowded, noisy, and expensive. On the other hand, the countryside is peaceful, green, and has fresh air. People there are usually close to their neighbours, and food is cheaper. The main problem is that there are fewer jobs and fewer entertainment options for young people.',
                        conclusion: 'Personally, I like living in the countryside when I want to relax, but the city is better for studying and finding a good career.'
                    },
                    vi: {
                        introduction: 'Sống ở thành phố và sống ở nông thôn rất khác nhau. Mỗi nơi đều có điểm tốt và điểm chưa tốt riêng.',
                        main: 'Thành phố hiện đại và tiện nghi với việc làm, trường học và giải trí tốt hơn. Tuy nhiên, nó thường đông đúc, ồn ào và đắt đỏ. Mặt khác, nông thôn yên bình, xanh mát và có không khí trong lành. Con người ở đó thường thân thiết với hàng xóm và thực phẩm rẻ hơn. Vấn đề chính là có ít việc làm và ít lựa chọn giải trí hơn cho giới trẻ.',
                        conclusion: 'Cá nhân em thích sống ở nông thôn khi muốn thư giãn, nhưng thành phố thì tốt hơn cho việc học tập và tìm kiếm sự nghiệp tốt.'
                    },
                    followups: [
                        {
                            q: 'Where do you live right now? Do you like it?',
                            a: 'I live in a peaceful area with friendly neighbours. I really like it because it is safe, clean, and close to my school.',
                            vi: 'Em sống ở một khu vực yên bình với hàng xóm thân thiện. Em rất thích vì nơi đây an toàn, sạch sẽ và gần trường học.'
                        },
                        {
                            q: 'Where would you like to live when you are retired?',
                            a: 'When I am older, I would like to live in the countryside or near the beach to enjoy fresh air and a quiet life.',
                            vi: 'Khi lớn tuổi hơn, em muốn sống ở nông thôn hoặc gần biển để tận hưởng không khí trong lành và cuộc sống yên tĩnh.'
                        },
                        {
                            q: 'Are rural areas changing nowadays?',
                            a: 'Yes! Many villages now have better roads, high-speed Internet, and modern schools, so life there is getting much easier.',
                            vi: 'Có ạ! Nhiều làng quê hiện nay đã có đường đẹp hơn, Internet tốc độ cao và trường học hiện đại, nên cuộc sống dễ dàng hơn nhiều.'
                        }
                    ]
                },
                {
                    id: 'u4-t4',
                    question: 'How has your hometown changed in the last five years?',
                    viQuestion: 'Quê hương em đã thay đổi như thế nào trong năm năm qua?',
                    wordCount: '110 words',
                    speech: {
                        introduction: 'Over the last five years, my hometown has changed a lot because of urbanisation and new investment.',
                        main: 'First, the roads are much wider and smoother than before, which makes travelling faster and safer. Second, many new buildings, cafés, and supermarkets have been built. For example, we now have a modern shopping area where young people can hang out on weekends. At the same time, some old trees and small rice fields have disappeared to make room for new houses.',
                        conclusion: 'Overall, I am happy because life here is more convenient. However, I hope my hometown keeps plenty of green parks and fresh air.'
                    },
                    vi: {
                        introduction: 'Trong năm năm qua, quê hương em đã thay đổi rất nhiều nhờ đô thị hóa và các khoản đầu tư mới.',
                        main: 'Thứ nhất, đường sá rộng rãi và bằng phẳng hơn trước rất nhiều, giúp việc đi lại nhanh và an toàn hơn. Thứ hai, nhiều tòa nhà, quán cà phê và siêu thị mới đã được xây dựng. Ví dụ, giờ đây chúng em có khu mua sắm hiện đại để tụ tập cuối tuần. Đồng thời, một số hàng cây cũ và cánh đồng lúa nhỏ đã biến mất để nhường chỗ cho nhà mới.',
                        conclusion: 'Nhìn chung, em rất vui vì cuộc sống ở đây tiện nghi hơn. Tuy nhiên, em hy vọng quê mình sẽ giữ được nhiều công viên xanh và không khí trong lành.'
                    },
                    followups: [
                        {
                            q: 'What do you like best about your hometown?',
                            a: 'I like the friendly people and the delicious local food the most. It always feels warm and comfortable here.',
                            vi: 'Em thích nhất là con người thân thiện và đồ ăn địa phương ngon. Ở đây lúc nào cũng có cảm giác ấm áp và thoải mái.'
                        },
                        {
                            q: 'What would you like to improve in your hometown?',
                            a: 'I would like to see more public parks and better sports facilities so teenagers have more places to play and exercise.',
                            vi: 'Em muốn có thêm nhiều công viên công cộng và cơ sở thể thao tốt hơn để thanh thiếu niên có thêm chỗ vui chơi và tập thể dục.'
                        },
                        {
                            q: 'Do tourists often visit your hometown?',
                            a: 'Some tourists visit for our quiet scenery and traditional food. I hope more people will discover it in the future.',
                            vi: 'Một số du khách ghé thăm vì cảnh sắc yên bình và ẩm thực truyền thống. Em hy vọng tương lai sẽ có nhiều người biết đến nơi này hơn.'
                        }
                    ]
                }
            ],
            vocab: [
                { w: 'urbanisation', p: 'n', m: 'đô thị hóa', ex: 'Urbanisation is happening very fast in developing countries.' },
                { w: 'high-rise building', p: 'n phr', m: 'tòa nhà cao tầng', ex: 'There are many high-rise buildings in the city centre.' },
                { w: 'traffic congestion', p: 'n phr', m: 'tắc nghẽn giao thông', ex: 'Traffic congestion is a daily problem during rush hour.' },
                { w: 'affordable', p: 'adj', m: 'giá phải chăng', ex: 'Young workers need more affordable housing in big cities.' },
                { w: 'infrastructure', p: 'n', m: 'cơ sở hạ tầng', ex: 'The city is improving its road and transport infrastructure.' },
                { w: 'resident', p: 'n', m: 'cư dân', ex: 'Local residents enjoy walking in the new public park.' },
                { w: 'rural area', p: 'n phr', m: 'khu vực nông thôn', ex: 'Many people move from rural areas to cities for work.' },
                { w: 'overcrowded', p: 'adj', m: 'quá đông đúc', ex: 'Buses are often overcrowded at seven in the morning.' },
                { w: 'cost of living', p: 'n phr', m: 'chi phí sinh hoạt', ex: 'The cost of living in Hanoi is higher than in my hometown.' },
                { w: 'rush hour', p: 'n phr', m: 'giờ cao điểm', ex: 'Try to leave early to avoid rush hour traffic.' },
                { w: 'facility', p: 'n', m: 'cơ sở vật chất', ex: 'The city offers modern sports and healthcare facilities.' },
                { w: 'expand', p: 'v', m: 'mở rộng', ex: 'The government plans to expand the subway network.' }
            ]
        },

        /* ========================= UNIT 5 ========================= */
        {
            id: 'u5',
            num: 5,
            name: 'Unit 5: The world of work',
            viName: 'Thế giới việc làm',
            color: 'coral',
            topics: [
                {
                    id: 'u5-t1',
                    question: 'Talk about your dream job in the future.',
                    viQuestion: 'Nói về công việc mơ ước của em trong tương lai.',
                    wordCount: '115 words',
                    speech: {
                        introduction: 'In the future, my dream job is to become an English teacher. I have wanted to do this job since I was in secondary school.',
                        main: 'First, I love English and I enjoy helping others understand new things. Teaching gives me a chance to share my knowledge and inspire students every day. Second, it is a meaningful and respected job in Vietnam. For example, a good teacher can help students feel confident and open doors to better opportunities. To achieve this goal, I am studying hard for the entrance exam and practicing my speaking skills daily.',
                        conclusion: 'I know teaching takes patience and hard work, but I believe it will be a very rewarding career for me.'
                    },
                    vi: {
                        introduction: 'Trong tương lai, công việc mơ ước của em là trở thành giáo viên tiếng Anh. Em đã muốn làm công việc này từ hồi cấp hai.',
                        main: 'Thứ nhất, em yêu tiếng Anh và thích giúp người khác hiểu những điều mới. Dạy học cho em cơ hội chia sẻ kiến thức và truyền cảm hứng cho học sinh mỗi ngày. Thứ hai, đây là một công việc ý nghĩa và được kính trọng ở Việt Nam. Ví dụ, một giáo viên giỏi có thể giúp học sinh tự tin hơn và mở ra những cơ hội tốt hơn. Để đạt được mục tiêu này, em đang học chăm chỉ cho kỳ thi đại học và luyện nói hằng ngày.',
                        conclusion: 'Em biết nghề giáo cần sự kiên nhẫn và chăm chỉ, nhưng em tin đây sẽ là một sự nghiệp rất đáng giá với mình.'
                    },
                    followups: [
                        {
                            q: 'What skills do you need for your dream job?',
                            a: 'I need good communication skills, strong English knowledge, and a lot of patience to work well with students.',
                            vi: 'Em cần kỹ năng giao tiếp tốt, kiến thức tiếng Anh vững và thật nhiều kiên nhẫn để làm việc tốt với học sinh.'
                        },
                        {
                            q: 'Do you think high salary is the most important thing in a job?',
                            a: 'Salary is important, of course, but I think enjoying my work and having a good work-life balance are just as important.',
                            vi: 'Lương tất nhiên quan trọng, nhưng em nghĩ yêu thích công việc và có sự cân bằng giữa công việc - cuộc sống cũng quan trọng không kém.'
                        },
                        {
                            q: 'Who influenced your career choice?',
                            a: 'My English teacher in high school inspired me the most because her lessons are always fun, clear, and encouraging.',
                            vi: 'Cô giáo tiếng Anh ở trường cấp ba truyền cảm hứng cho em nhiều nhất vì bài giảng của cô luôn vui vẻ, rõ ràng và động viên học sinh.'
                        }
                    ]
                },
                {
                    id: 'u5-t2',
                    question: 'Should high school students have a part-time job?',
                    viQuestion: 'Học sinh cấp ba có nên làm thêm (part-time) không?',
                    wordCount: '113 words',
                    speech: {
                        introduction: 'Many high school students want to get a part-time job. In my opinion, it can be good if students manage their time well.',
                        main: 'On the positive side, a part-time job helps students earn some pocket money and learn useful soft skills like teamwork and communication. For example, working at a café teaches you how to stay polite and handle busy hours. However, if students work too many hours, they may feel tired and get lower grades at school. Because of this, study should always come first.',
                        conclusion: 'To sum up, I think part-time jobs are great during summer holidays, but during the school year students should focus mainly on studying.'
                    },
                    vi: {
                        introduction: 'Nhiều học sinh cấp ba muốn đi làm thêm. Theo em, điều này có thể tốt nếu học sinh biết quản lý thời gian hợp lý.',
                        main: 'Về mặt tích cực, làm thêm giúp học sinh kiếm thêm tiền tiêu vặt và học các kỹ năng mềm hữu ích như làm việc nhóm và giao tiếp. Ví dụ, làm việc ở quán cà phê dạy bạn cách lịch sự và xử lý giờ đông khách. Tuy nhiên, nếu làm quá nhiều giờ, học sinh có thể mệt mỏi và bị tụt điểm ở trường. Vì vậy, việc học vẫn luôn phải đặt lên hàng đầu.',
                        conclusion: 'Tóm lại, em nghĩ làm thêm rất tốt trong dịp nghỉ hè, nhưng trong năm học học sinh nên tập trung chủ yếu vào việc học.'
                    },
                    followups: [
                        {
                            q: 'What kind of part-time job is suitable for students?',
                            a: 'Safe and flexible jobs like tutoring younger kids, working in a bookstore, or helping at a small café are good choices.',
                            vi: 'Những công việc an toàn và linh hoạt như gia sư cho em nhỏ, làm ở hiệu sách hoặc phụ ở quán cà phê nhỏ là lựa chọn tốt.'
                        },
                        {
                            q: 'Have you ever had a part-time job?',
                            a: 'Not yet, because I am focusing on my grade 12 exams. I would like to try a summer job after the national exam.',
                            vi: 'Chưa ạ, vì em đang tập trung cho kỳ thi lớp 12. Em muốn thử làm thêm mùa hè sau kỳ thi tốt nghiệp.'
                        },
                        {
                            q: 'What is the most important skill a part-time job can teach?',
                            a: 'Time management is the most useful skill. You learn how to finish both your work and homework on time.',
                            vi: 'Quản lý thời gian là kỹ năng hữu ích nhất. Bạn học được cách hoàn thành cả công việc lẫn bài tập đúng hạn.'
                        }
                    ]
                },
                {
                    id: 'u5-t3',
                    question: 'What qualities do employers look for in a good worker?',
                    viQuestion: 'Nhà tuyển dụng tìm kiếm những phẩm chất nào ở một nhân viên giỏi?',
                    wordCount: '110 words',
                    speech: {
                        introduction: 'Getting a good job today is very competitive. Employers usually look for three important qualities in a candidate.',
                        main: 'First, they want someone who is responsible and always punctual. Arriving on time and finishing tasks by the deadline show that you truly respect your job. Second, good communication and teamwork skills are essential because most jobs require working closely with other people. Finally, employers love workers who are willing to learn new things and adapt to changes, especially with modern technology.',
                        conclusion: 'Therefore, I think students should start practicing these soft skills at school right now so we are ready for the future workplace.'
                    },
                    vi: {
                        introduction: 'Tìm được một công việc tốt ngày nay rất cạnh tranh. Nhà tuyển dụng thường tìm kiếm ba phẩm chất quan trọng ở một ứng viên.',
                        main: 'Thứ nhất, họ muốn một người có trách nhiệm và đúng giờ. Đến đúng giờ và hoàn thành công việc đúng hạn cho thấy bạn tôn trọng công việc của mình. Thứ hai, kỹ năng giao tiếp và làm việc nhóm rất thiết yếu vì hầu hết các công việc đều cần làm cùng người khác. Cuối cùng, nhà tuyển dụng thích những nhân viên sẵn sàng học hỏi điều mới và thích nghi với thay đổi, đặc biệt là với công nghệ hiện đại.',
                        conclusion: 'Vì vậy, em nghĩ học sinh nên bắt đầu rèn luyện những kỹ năng mềm này ngay ở trường để sẵn sàng cho môi trường làm việc tương lai.'
                    },
                    followups: [
                        {
                            q: 'Are soft skills as important as school grades?',
                            a: 'Yes, they are. Good grades help you get an interview, but soft skills help you work well with people and keep the job.',
                            vi: 'Có ạ. Điểm cao giúp bạn có cơ hội phỏng vấn, nhưng kỹ năng mềm giúp bạn làm việc tốt với mọi người và giữ được công việc.'
                        },
                        {
                            q: 'How can students improve their teamwork skills?',
                            a: 'We can join group projects, school clubs, or sports teams. Listening to teammates and sharing tasks helps a lot.',
                            vi: 'Chúng ta có thể tham gia bài tập nhóm, câu lạc bộ trường hoặc đội thể thao. Lắng nghe đồng đội và chia sẻ công việc giúp ích rất nhiều.'
                        },
                        {
                            q: 'What should you do before going to a job interview?',
                            a: 'I should research the company, prepare a neat CV, dress politely, and practice answering common interview questions.',
                            vi: 'Em nên tìm hiểu về công ty, chuẩn bị CV gọn gàng, ăn mặc lịch sự và luyện trả lời các câu hỏi phỏng vấn thường gặp.'
                        }
                    ]
                },
                {
                    id: 'u5-t4',
                    question: 'How is technology changing the world of work?',
                    viQuestion: 'Công nghệ đang thay đổi thế giới việc làm như thế nào?',
                    wordCount: '112 words',
                    speech: {
                        introduction: 'Technology is changing the way we work faster than ever before. It brings both exciting opportunities and new challenges.',
                        main: 'First, many jobs can now be done online from home using laptops and video calls. This gives workers more flexibility and saves travel time. Second, computers and AI can do boring, repetitive tasks quickly, so workers can focus on creative ideas instead. For example, teachers use smart apps to make lessons more fun. However, some simple jobs may disappear, so workers need to keep learning new digital skills.',
                        conclusion: 'In short, technology is a helpful tool. If we keep upgrading our skills, we will have a bright future at work.'
                    },
                    vi: {
                        introduction: 'Công nghệ đang thay đổi cách chúng ta làm việc nhanh hơn bao giờ hết. Nó mang lại cả những cơ hội thú vị lẫn thách thức mới.',
                        main: 'Thứ nhất, nhiều công việc hiện nay có thể làm trực tuyến tại nhà bằng máy tính xách tay và gọi video. Điều này giúp nhân viên linh hoạt hơn và tiết kiệm thời gian đi lại. Thứ hai, máy tính và AI có thể làm nhanh các công việc nhàm chán, lặp đi lặp lại, để con người tập trung vào ý tưởng sáng tạo. Ví dụ, giáo viên dùng ứng dụng thông minh để bài học vui hơn. Tuy nhiên, một số công việc đơn giản có thể biến mất, nên người lao động cần liên tục học kỹ năng số mới.',
                        conclusion: 'Tóm lại, công nghệ là một công cụ hữu ích. Nếu chúng ta không ngừng nâng cấp kỹ năng, chúng ta sẽ có một tương lai tươi sáng trong công việc.'
                    },
                    followups: [
                        {
                            q: 'Would you like to work from home or in an office?',
                            a: 'I prefer working in an office a few days a week and at home the rest. That way I can meet colleagues and also save travel time.',
                            vi: 'Em thích làm ở văn phòng vài ngày một tuần và ở nhà những ngày còn lại. Như vậy vừa gặp được đồng nghiệp vừa tiết kiệm thời gian đi lại.'
                        },
                        {
                            q: 'Can AI replace teachers in the future?',
                            a: 'I do not think so. AI can give information, but teachers give emotional support, encouragement, and real human care.',
                            vi: 'Em không nghĩ vậy. AI có thể cung cấp thông tin, nhưng giáo viên mang lại sự hỗ trợ tinh thần, sự động viên và sự quan tâm chân thành.'
                        },
                        {
                            q: 'What digital skill should every student learn today?',
                            a: 'Every student should know how to use basic office tools, search safely online, and use AI tools carefully for learning.',
                            vi: 'Mọi học sinh nên biết dùng các công cụ văn phòng cơ bản, tìm kiếm an toàn trên mạng và dùng công cụ AI cẩn thận để học tập.'
                        }
                    ]
                }
            ],
            vocab: [
                { w: 'apply for (a job)', p: 'v phr', m: 'nộp đơn xin việc', ex: 'He wants to apply for a part-time job at a bookstore.' },
                { w: 'application / CV', p: 'n', m: 'đơn xin việc / sơ yếu lý lịch', ex: 'Make sure your CV is clear and easy to read.' },
                { w: 'employer / employee', p: 'n', m: 'nhà tuyển dụng / nhân viên', ex: 'Good employers care about their employees.' },
                { w: 'part-time / full-time', p: 'adj', m: 'bán thời gian / toàn thời gian', ex: 'Students often choose part-time jobs during summer.' },
                { w: 'rewarding', p: 'adj', m: 'đáng giá, bổ ích', ex: 'Helping others makes teaching a very rewarding career.' },
                { w: 'challenging', p: 'adj', m: 'đầy thử thách', ex: 'Being a doctor is a challenging but meaningful job.' },
                { w: 'flexible', p: 'adj', m: 'linh hoạt', ex: 'Working online offers very flexible hours.' },
                { w: 'repetitive', p: 'adj', m: 'lặp đi lặp lại', ex: 'Robots are good at doing repetitive factory tasks.' },
                { w: 'vacancy', p: 'n', m: 'vị trí việc làm trống', ex: 'There is a job vacancy for a receptionist at the hotel.' },
                { w: 'qualification', p: 'n', m: 'bằng cấp, trình độ chuyên môn', ex: 'You need the right qualifications to become a nurse.' },
                { w: 'soft skills', p: 'n phr', m: 'kỹ năng mềm', ex: 'Teamwork and communication are important soft skills.' },
                { w: 'punctual', p: 'adj', m: 'đúng giờ', ex: 'Being punctual leaves a good impression at an interview.' }
            ]
        }
    ],

    phrases: [
        {
            cat: 'Mở đầu (Opening)',
            en: 'Today, I would like to talk about...',
            vi: 'Hôm nay, em muốn nói về...',
            note: 'Dễ dùng nhất cho mọi đề bài Speaking.'
        },
        {
            cat: 'Mở đầu (Opening)',
            en: 'There are two / three main reasons for this.',
            vi: 'Có hai / ba lý do chính cho điều này.',
            note: 'Giúp bài nói rõ bố cục ngay từ câu đầu.'
        },
        {
            cat: 'Mở đầu (Opening)',
            en: 'In my opinion, ... is a very important topic today.',
            vi: 'Theo em, ... là một chủ đề rất quan trọng hiện nay.',
            note: 'Mở đầu an toàn khi cần thêm thời gian nghĩ ý.'
        },
        {
            cat: 'Chuyển ý (Linking)',
            en: 'First / Firstly, ... Second / Secondly, ... Finally, ...',
            vi: 'Thứ nhất... Thứ hai... Cuối cùng...',
            note: 'Bộ ba chuyển ý rõ ràng, dễ nghe và ăn điểm mạch lạc.'
        },
        {
            cat: 'Chuyển ý (Linking)',
            en: 'In addition, / Besides, ...',
            vi: 'Ngoài ra, / Bên cạnh đó...',
            note: 'Dùng để bổ sung thêm ý cùng chiều.'
        },
        {
            cat: 'Chuyển ý (Linking)',
            en: 'However, / On the other hand, ...',
            vi: 'Tuy nhiên, / Mặt khác...',
            note: 'Dùng để nêu mặt trái hoặc ý đối lập.'
        },
        {
            cat: 'Nêu ví dụ (Examples)',
            en: 'For example, / For instance, ...',
            vi: 'Ví dụ như...',
            note: 'Luôn thêm 1 ví dụ ngắn để bài nói tự nhiên hơn.'
        },
        {
            cat: 'Nêu ý kiến (Opinions)',
            en: 'I believe that... / Personally, I think that...',
            vi: 'Em tin rằng... / Cá nhân em nghĩ rằng...',
            note: 'Nêu quan điểm cá nhân tự nhiên ở trình độ A2–B1.'
        },
        {
            cat: 'Nêu ý kiến (Opinions)',
            en: 'To me, the best part is...',
            vi: 'Đối với em, điều tuyệt vời nhất là...',
            note: 'Rất hợp khi nói về người ngưỡng mộ, lễ hội, công việc.'
        },
        {
            cat: 'Câu giờ tự nhiên (Buy time)',
            en: 'That is an interesting question. Let me think for a second.',
            vi: 'Đó là một câu hỏi thú vị. Em nghĩ một chút nhé ạ.',
            note: 'Dùng khi giám khảo hỏi thêm bất ngờ.'
        },
        {
            cat: 'Kết thúc (Conclusion)',
            en: 'In conclusion, / To sum up, / In short, ...',
            vi: 'Tóm lại...',
            note: 'Báo hiệu kết bài rõ ràng cho giám khảo.'
        },
        {
            cat: 'Kết thúc (Conclusion)',
            en: 'Thank you for listening!',
            vi: 'Cảm ơn thầy/cô đã lắng nghe!',
            note: 'Câu chốt lịch sự sau khi kết thúc bài nói.'
        }
    ],

    summary: [
        {
            title: 'Khung bài nói 3 phần chuẩn điểm cao',
            tag: 'Cấu trúc vàng',
            front: 'Mỗi bài nói 100–130 từ cần có gì?',
            back: '1. Introduction (1–2 câu): Giới thiệu chủ đề\n2. Main ideas (4–6 câu): 2–3 ý chính + ví dụ ngắn\n3. Conclusion (1–2 câu): Tóm lại & quan điểm cá nhân + "Thank you for listening!"'
        },
        {
            title: 'So sánh kép / Mục đích / Nguyên nhân',
            tag: 'Ngữ pháp ăn điểm',
            front: '3 cấu trúc câu ngắn, dễ nhớ cho mọi Unit',
            back: '• S + V + because + S + V (nêu lý do)\n• By + V-ing, we can + V (nêu giải pháp)\n• Although / Even though + S + V, S + V (nêu tương phản)'
        },
        {
            title: 'Thì động từ cần nhớ (Unit 1–5)',
            tag: 'Ngữ pháp trọng tâm',
            front: 'Dùng thì nào cho từng chủ đề?',
            back: '• Unit 1 (Tiểu sử): Quá khứ đơn (was born, worked, won)\n• Unit 2, 3, 4 (Hiện trạng): Hiện tại đơn / Hiện tại tiếp diễn (is becoming, helps)\n• Unit 5 (Ước mơ): Tương lai / want to + V (plan to, hope to)'
        },
        {
            title: 'Top từ vựng Unit 1 (Life stories)',
            tag: 'Từ vựng cốt lõi',
            front: '5 từ nhất định phải nhớ của Unit 1',
            back: 'admire (ngưỡng mộ) · inspire (truyền cảm hứng) · achievement (thành tựu) · overcome (vượt qua) · give up (từ bỏ)'
        },
        {
            title: 'Top từ vựng Unit 2 (Multicultural world)',
            tag: 'Từ vựng cốt lõi',
            front: '5 từ nhất định phải nhớ của Unit 2',
            back: 'multicultural (đa văn hóa) · cultural identity (bản sắc) · custom (phong tục) · culture shock (sốc văn hóa) · preserve (giữ gìn)'
        },
        {
            title: 'Top từ vựng Unit 3 (Green living)',
            tag: 'Từ vựng cốt lõi',
            front: '5 từ nhất định phải nhớ của Unit 3',
            back: 'eco-friendly (thân thiện MT) · single-use (dùng 1 lần) · reusable (tái sử dụng) · recycle (tái chế) · cut down on (cắt giảm)'
        },
        {
            title: 'Top từ vựng Unit 4 (Urbanisation)',
            tag: 'Từ vựng cốt lõi',
            front: '5 từ nhất định phải nhớ của Unit 4',
            back: 'urbanisation (đô thị hóa) · traffic congestion (kẹt xe) · affordable (giá phải chăng) · overcrowded (quá tải) · cost of living (chi phí sinh hoạt)'
        },
        {
            title: 'Top từ vựng Unit 5 (World of work)',
            tag: 'Từ vựng cốt lõi',
            front: '5 từ nhất định phải nhớ của Unit 5',
            back: 'apply for (nộp đơn) · part-time (bán thời gian) · rewarding (đáng giá) · soft skills (kỹ năng mềm) · punctual (đúng giờ)'
        },
        {
            title: 'Mẹo phát âm & tâm lý phòng thi',
            tag: 'Mẹo thi Speaking',
            front: '4 bí quyết nói tự nhiên, không bị khựng',
            back: '• Nói chậm rãi, rõ âm cuối (s, ed)\n• Dùng câu ngắn 10–15 từ, đừng dịch word-by-word từ câu dài\n• Lỡ quên từ thì diễn đạt đơn giản hơn, đừng im lặng quá lâu\n• Luôn nhìn giám khảo và kết thúc bằng "Thank you for listening!"'
        }
    ]
};
