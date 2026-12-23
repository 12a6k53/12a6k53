/* ==========================================================
EXAM_DATA — danh sách đề thi. Thêm đề mới bằng cách push 1 object
cùng cấu trúc vào mảng này (xem vị trí INSERT EXAM 02 HERE).
Quy ước trong bài đọc:
[[n]]          -> chỗ trống câu n
{{n|từ}}       -> từ vựng / từ được hỏi ở câu n (highlight)
{{u39|câu}}    -> câu được gạch chân ở câu 39
========================================================== */
const Q = (n, stem, opts, ans, tag, exp, tr, extra) => Object.assign({
    n,
    stem,
    opts,
    ans,
    tag,
    exp,
    tr
}, extra || {});

const EXAM_DATA = [{
    id: 'de01',
    title: 'Đề số 01',
    subtitle: 'Ôn tập Cuối học kì I – Tiếng Anh 12',
    source: 'HOCMAI',
    duration: 50,
    parts: [{
        name: 'Điền khuyết',
        range: '1–12'
    }, {
        name: 'Sắp xếp',
        range: '13–17'
    }, {
        name: 'Hoàn thành đoạn văn',
        range: '18–22'
    }, {
        name: 'Đọc hiểu',
        range: '23–40'
    }],
    groups: [/* ---------------- PHẦN 1 ---------------- */
    {
        id: 'g1',
        part: 0,
        skill: 'grammar',
        instruction: 'Read the following announcement and mark the letter A, B, C, or D to indicate the correct option that best fits each of the numbered blanks from 1 to 6.',
        passage: {
            title: 'GREEN CAMPUS INITIATIVE 2025 – TOWARDS ZERO WASTE',
            text: `Are you ready to make a real difference in protecting our environment? Join our Green Campus Campaign this November! Small changes in our daily habits can have a profound impact [[1]] our local ecosystem. First, students are encouraged to eliminate [[2]] plastics, such as disposable cutlery and drink containers. Second, the campaign aims to promote [[3]], encouraging youth to adopt eco-friendly lifestyles. Furthermore, we are launching several student-led projects [[4]] organic waste into high-quality compost for our school gardens. To conserve energy, remember to [[5]] unnecessary electricity use in classrooms. Together, we can pave the way [[6]] a cleaner, greener future for the next generation!`
        },
        questions: [Q(1, '', ['for', 'in', 'at', 'on'], 'D', 'Collocation', 'Collocation cố định: have an impact ON something (có tác động/ảnh hưởng đến cái gì).', 'Những thay đổi nhỏ trong thói quen hằng ngày có thể có tác động sâu sắc đến hệ sinh thái địa phương của chúng ta.'), Q(2, '', ['single-use', 'reusable', 'eco-friendly', 'biodegradable'], 'A', 'Từ vựng Unit 3 – Green Living', 'single-use plastics = đồ nhựa dùng một lần. Các đáp án còn lại (reusable, eco-friendly, biodegradable) đều mang nghĩa tích cực nên không phải thứ cần "loại bỏ".', 'Học sinh được khuyến khích loại bỏ đồ nhựa dùng một lần, chẳng hạn như dao kéo và hộp đựng đồ uống dùng một lần.'), Q(3, '', ['sustainability', 'sustainable', 'sustainably', 'sustain'], 'A', 'Từ loại (Word form)', 'Sau động từ promote cần một danh từ làm tân ngữ. sustainability (n) = sự phát triển bền vững.', 'Thứ hai, chiến dịch nhằm thúc đẩy sự phát triển bền vững, khuyến khích giới trẻ áp dụng lối sống thân thiện với môi trường.'), Q(4, '', ['which produced', 'produced', 'producing', 'to produce'], 'C', 'Rút gọn mệnh đề quan hệ', 'Rút gọn MĐQH dạng chủ động (hiện tại phân từ): projects which produce... → projects producing...', '...khởi xướng một số dự án do học sinh dẫn dắt nhằm tạo ra phân bón hữu cơ chất lượng cao cho vườn trường.'), Q(5, '', ['get along with', 'look back on', 'cut down on', 'carry out'], 'C', 'Cụm động từ (Phrasal verb)', 'cut down on = cắt giảm (mức tiêu thụ / sử dụng).', 'Để tiết kiệm năng lượng, hãy nhớ cắt giảm việc sử dụng điện không cần thiết trong lớp học.'), Q(6, '', ['with', 'for', 'to', 'about'], 'B', 'Thành ngữ / Collocation nâng cao', 'pave the way FOR something = mở đường / tạo tiền đề cho cái gì.', 'Cùng nhau, chúng ta có thể mở đường cho một tương lai sạch hơn, xanh hơn cho thế hệ mai sau!')]
    }, {
        id: 'g2',
        part: 0,
        skill: 'grammar',
        instruction: 'Read the following short article and mark the letter A, B, C, or D to indicate the correct option that best fits each of the numbered blanks from 7 to 12.',
        passage: {
            title: 'NAVIGATING CAREER PATHS IN THE DIGITAL AGE',
            text: `In today's fast-changing job market, career choices are no longer strictly linear. While Linh [[7]] emerging career trends online last week, she stumbled upon fascinating opportunities in artificial intelligence and green technology. Many industries are currently experiencing a high number of job [[8]] for multi-skilled candidates. Experts strongly advise that a job applicant's CV [[9]] tailored to highlight problem-solving and adaptability. Interestingly, [[10]] flexible you are in upgrading your skill set, the greater your chances of professional advancement become. Furthermore, participating in internships that are directly [[11]] current industry standards will prepare young graduates for the future. Don't let your knowledge become [[12]]; lifelong learning is the key to thriving in any modern profession!`
        },
        questions: [Q(7, '', ['was researching', 'researched', 'has researched', 'had researched'], 'A', 'Phối hợp thì QKTD – QKĐ', 'While + S + was/were V-ing (hành động đang diễn ra trong quá khứ), S + V-ed (hành động ngắn chen vào). Ở đây: While Linh was researching..., she stumbled upon...', 'Trong khi Linh đang tìm hiểu các xu hướng nghề nghiệp mới trên mạng vào tuần trước, bạn ấy tình cờ bắt gặp những cơ hội thú vị trong lĩnh vực AI và công nghệ xanh.'), Q(8, '', ['qualifications', 'vacancies', 'overtimes', 'shifts'], 'B', 'Từ vựng Unit 5 – The World of Work', 'job vacancies = các vị trí công việc còn trống / đang tuyển dụng.', 'Nhiều ngành hiện đang có số lượng lớn vị trí tuyển dụng dành cho các ứng viên đa năng.'), Q(9, '', ['be', 'is', 'being', 'to be'], 'A', 'Thức giả định (Subjunctive)', 'Câu giả định: advise that + S + (should) + V-bare. Dạng bị động: be + V3/ed → CV be tailored.', 'Các chuyên gia khuyên rằng CV của ứng viên nên được thiết kế riêng để làm nổi bật khả năng giải quyết vấn đề và khả năng thích nghi.'), Q(10, '', ['The most', 'More and more', 'The more', 'As more'], 'C', 'So sánh kép (Double comparatives)', 'The + so sánh hơn + S + V, the + so sánh hơn + S + V (Càng... thì càng...). Vế sau có "the greater" → vế trước cần "The more".', 'Bạn càng linh hoạt trong việc nâng cấp kỹ năng, cơ hội thăng tiến của bạn càng lớn.'), Q(11, '', ['as opposed to', 'in line with', 'on account of', 'in place of'], 'B', 'Cụm giới từ nâng cao', 'in line with = phù hợp với / tương thích với.', 'Tham gia các kỳ thực tập phù hợp trực tiếp với tiêu chuẩn ngành hiện tại sẽ giúp các bạn trẻ mới tốt nghiệp chuẩn bị cho tương lai.'), Q(12, '', ['repetitive', 'rewarding', 'obsolete', 'hands-on'], 'C', 'Từ vựng nâng cao Unit 9 – Career Paths', 'obsolete (adj) = lỗi thời, không còn được sử dụng / phù hợp.', 'Đừng để kiến thức của bạn trở nên lỗi thời; học tập suốt đời là chìa khóa để phát triển trong mọi nghề nghiệp hiện đại!')]
    }, /* ---------------- PHẦN 2 ---------------- */
    {
        id: 'g3',
        part: 1,
        skill: 'order',
        passage: null,
        instruction: 'Mark the letter A, B, C, or D to indicate the best arrangement of utterances / sentences to make a meaningful exchange or text.',
        questions: [Q(13, 'Sắp xếp hội thoại:', ['a - c - b', 'b - a - c', 'c - b - a', 'c - a - b'], 'C', 'Sắp xếp hội thoại', 'Logic hội thoại: (c) Nam chào và hỏi kế hoạch cuối tuần → (b) Lan trả lời định đi hội chợ văn hóa bánh trung thu và rủ Nam đi cùng → (a) Nam hưởng ứng và nhận xét tích cực về lễ hội.', '', {
            lines: ['a. Nam: That sounds wonderful! Mid-Autumn Festival is a great opportunity to explore local customs.', 'b. Lan: I\'m planning to attend the Mooncake Cultural Fair downtown this Saturday. Would you like to join me?', 'c. Nam: Hi Lan! Do you have any plans for the upcoming weekend?']
        }), Q(14, 'Sắp xếp hội thoại:', ['c - b - a', 'b - c - a', 'a - b - c', 'b - a - c'], 'B', 'Sắp xếp hội thoại', 'Logic hội thoại: (b) Mai thông báo tin mừng được nhận thực tập → (c) Mark chúc mừng và hỏi về vị trí công việc → (a) Mark nhận xét về giá trị của kinh nghiệm thực tế đối với hồ sơ xin việc (CV).', '', {
            lines: ['a. Mark: That\'s awesome! Gaining hands-on experience will definitely boost your CV.', 'b. Mai: Guess what? I have just been accepted for a part-time internship at an AI tech startup!', 'c. Mark: Wow, congratulations Mai! What position will you be taking on?']
        }), Q(15, 'Sắp xếp đoạn văn:', ['d - b - a - e - c', 'd - a - e - b - c', 'a - d - e - b - c', 'd - a - b - e - c'], 'B', 'Sắp xếp đoạn văn', 'Mạch lập luận: (d) câu chủ đề giới thiệu thực trạng đô thị hóa → (a) nguyên nhân người dân di cư ra thành phố → (e) kết quả của làn sóng di cư (This population influx) gây áp lực lên hạ tầng → (b) mở rộng mặt trái về quá tải hạ tầng & kẹt xe (However) → (c) giải pháp của chính quyền (To resolve these challenges).', '', {
            lines: ['a. Consequently, rural residents move to major cities in pursuit of better job opportunities and living standards.', 'b. However, rapid urban growth often leads to severe infrastructure overload and traffic congestion.', 'c. To resolve these challenges, municipal authorities must invest in smart infrastructure and sustainable housing.', 'd. Urbanisation has accelerated significantly across developing nations over the past few decades.', 'e. This population influx creates immense pressure on healthcare, education, and public transport systems.']
        }), Q(16, 'Sắp xếp đoạn văn (tiểu sử):', ['b - e - a - c - d', 'e - b - a - c - d', 'b - a - e - c - d', 'e - a - b - c - d'], 'A', 'Sắp xếp đoạn văn', 'Bố cục bài tiểu sử (Unit 1): (b) giới thiệu tầm vóc lịch sử của Đại tướng Võ Nguyên Giáp → (e) quê quán, thời trẻ và quá trình tham gia cách mạng → (a) sự nghiệp quân sự và các chiến công → (c) chiến thuật và sự kính trọng của thế giới → (d) di sản truyền cảm hứng cho thế hệ mai sau.', '', {
            lines: ['a. During his military career, he successfully led the Vietnamese people to historic victories against foreign forces.', 'b. General Vo Nguyen Giap is widely recognized as one of the most brilliant military strategists of the 20th century.', 'c. His innovative tactics and profound dedication to national independence gained immense respect worldwide.', 'd. Today, his remarkable legacy continues to inspire generations of young people around the globe.', 'e. Born in Quang Binh province, he joined the revolutionary movement at an early age and dedicated his life to the nation.']
        }), Q(17, 'Sắp xếp đoạn văn:', ['c - a - b - d - e', 'c - d - a - b - e', 'a - c - d - b - e', 'c - a - d - b - e'], 'D', 'Sắp xếp đoạn văn', 'Mạch diễn dịch: (c) giới thiệu tác động của AI trong giáo dục → (a) ví dụ minh họa về chatbot (For instance) → (d) kết quả học tập được cải thiện (As a result) → (b) góc nhìn phản biện về vai trò người thầy (Nevertheless) → (e) kết luận về sự kết hợp cân bằng giữa công nghệ và giáo viên (Ultimately).', '', {
            lines: ['a. For instance, AI chatbots can answer students\' queries instantly and tailor learning materials to individual speeds.', 'b. Nevertheless, educators emphasize that technology should complement, rather than replace, human instruction.', 'c. Artificial intelligence is rapidly transforming traditional classrooms into interactive digital learning hubs.', 'd. As a result, learners can acquire knowledge more efficiently and overcome academic hurdles with ease.', 'e. Ultimately, a balanced combination of AI tools and teacher guidance will shape the future of modern education.']
        })]
    }, /* ---------------- PHẦN 3 ---------------- */
    {
        id: 'g4',
        part: 2,
        skill: 'reading',
        instruction: 'Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits each of the numbered blanks from 18 to 22.',
        passage: {
            title: 'ARTIFICIAL INTELLIGENCE AND THE FUTURE OF WORK',
            text: `Artificial intelligence (AI) has rapidly transformed the global employment landscape, creating unprecedented opportunities alongside major structural challenges. Modern digital platforms, [[18]], allow automated systems to process vast amounts of data in seconds. Many businesses are now implementing machine learning algorithms, [[19]]. While automation replaces routine and repetitive physical jobs, [[20]]. Experts suggest that future employees should focus on developing adaptability and soft skills. Educational institutions are urged to update their curricula [[21]]. In the long run, [[22]], ensuring sustainable growth in the workforce.`
        },
        questions: [Q(18, '', ['which have been developed by leading technology corporations', 'developed by leading technology corporations', 'whose development by leading technology corporations', 'that develop leading technology corporations'], 'A', 'Mệnh đề quan hệ', 'Mệnh đề quan hệ không xác định bổ nghĩa cho danh từ số nhiều "Modern digital platforms". Dùng which + động từ bị động: which have been developed by...', ''), Q(19, '', ['which enabling companies to optimize workflow efficiency and cut operational costs', 'to enable companies optimize workflow efficiency and cut operational costs', 'enabled companies optimizing workflow efficiency and cut operational costs', 'enabling companies to optimize workflow efficiency and cut operational costs'], 'D', 'Rút gọn mệnh đề (V-ing chỉ kết quả)', 'Dạng rút gọn mệnh đề chỉ kết quả bằng cụm hiện tại phân từ: enabling companies to V... (cho phép các công ty tối ưu hóa hiệu suất công việc và cắt giảm chi phí). A sai vì "which + V-ing"; B thiếu "to" trước optimize.', ''), Q(20, '', ['because human creativity, empathy, and critical thinking remain essential', 'human creativity, empathy, and critical thinking remain essential in decision-making', 'that human creativity, empathy, and critical thinking remaining essential', 'which human creativity, empathy, and critical thinking remain essential'], 'B', 'Cấu trúc câu', 'Đã có mệnh đề phụ thuộc mở đầu bằng While..., mệnh đề chính cần là một mệnh đề độc lập hoàn chỉnh: Chủ ngữ (human creativity, empathy, and critical thinking) + Động từ chính (remain).', ''), Q(21, '', ['so that students can acquire relevant digital skills before entering the job market', 'in order to students acquiring relevant digital skills before entering the job market', 'although students acquire relevant digital skills before entering the job market', 'despite students can acquire relevant digital skills before entering the job market'], 'A', 'Mệnh đề chỉ mục đích', 'Mệnh đề chỉ mục đích: so that + S + can + V-bare (để học sinh có thể tích lũy các kỹ năng số phù hợp trước khi bước vào thị trường lao động).', ''), Q(22, '', ['individuals who continuously pursue lifelong learning will maintain a strong competitive edge', 'pursuing lifelong learning continuously for individuals maintain a strong competitive edge', 'that individuals continuously pursue lifelong learning maintaining a strong competitive edge', 'which individuals who continuously pursue lifelong learning maintain a strong competitive edge'], 'A', 'Cấu trúc câu', 'Sau trạng ngữ In the long run cần một mệnh đề chính hoàn chỉnh: chủ ngữ là individuals [who continuously pursue lifelong learning] + động từ chia thì tương lai will maintain a strong competitive edge.', '')]
    }, /* ---------------- PHẦN 4 ---------------- */
    {
        id: 'g5',
        part: 3,
        skill: 'reading',
        instruction: 'Read the following passage and mark the letter A, B, C, or D to indicate the correct answer to each of the questions from 23 to 30.',
        passage: {
            title: 'Bài đọc 1 · Câu 23–30',
            text: `Multiculturalism has become a defining feature of modern societies as globalization continues to bridge geographic boundaries. In multicultural nations such as Canada, Australia, and Singapore, individuals from diverse ethnic backgrounds live, work, and interact side by side. This cultural richness introduces a fascinating tapestry of languages, culinary traditions, artistic expressions, and social customs, enriching the daily experiences of citizens.

However, navigating a multicultural environment is not without its complexities. When people relocate to a foreign country, {{26|they}} frequently encounter {{24|culture shock—a psychological disorientation caused by sudden exposure to unfamiliar social norms, communication styles, and values}}. For instance, behavioral practices that are considered respectful in one country might be perceived as impolite or offensive in another. Overcoming culture shock requires patience, open-mindedness, and cross-cultural empathy. Rather than expecting newcomers to fully {{25|assimilate}} by relinquishing their heritage, progressive nations promote cultural integration, where individuals embrace their host country's culture while proudly preserving their unique cultural roots.

Educational institutions and workplaces play a vital role in fostering multicultural appreciation. Schools that incorporate global perspectives into their curricula enable students to challenge cultural stereotypes and cultivate mutual respect. Similarly, multinational corporations that celebrate diversity often demonstrate superior problem-solving capabilities, as {{28|teams with varied cultural backgrounds bring unique perspectives to complex challenges}}.

Ultimately, multiculturalism should not be viewed as a threat to national identity, but rather as an invaluable asset. By fostering an {{27|inclusive}} environment where cultural diversity is cherished, societies can build greater social cohesion, spur innovation, and prepare their citizens to thrive in an interconnected global community.`
        },
        questions: [Q(23, 'What is the primary topic of the passage?', ['The history of immigration laws in Canada, Australia, and Singapore.', 'The severe psychological impacts of culture shock on international students.', 'How multinational corporations control employee behavior in global offices.', 'The benefits and challenges of multiculturalism and the significance of cultural integration.'], 'D', 'Ý chính (Main idea)', 'Bài đọc khái quát bức tranh đa văn hóa: nêu lợi ích (sự phong phú văn hóa, khả năng giải quyết vấn đề, gắn kết xã hội, đổi mới sáng tạo), thách thức (culture shock) và nhấn mạnh giải pháp là hội nhập văn hóa (cultural integration). A chỉ lấy tên các nước làm ví dụ; B chỉ là một chi tiết của đoạn 2; C chỉ là ví dụ phụ ở đoạn 3.', ''), // NOTE: PDF ghi đáp án B nhưng nội dung bài đọc/lời giải khớp D -> đặt D theo yêu cầu.
        Q(24, 'According to paragraph 2, what is "culture shock"?', ['A legal dispute between immigrants and host governments.', 'A physical disease caused by consuming foreign foods.', 'A complete refusal by local residents to talk to foreigners.', 'A psychological disorientation caused by exposure to unfamiliar customs and values.'], 'D', 'Đọc chi tiết', 'Căn cứ đoạn 2: "...culture shock—a psychological disorientation caused by sudden exposure to unfamiliar social norms, communication styles, and values."', ''), Q(25, 'The word "assimilate" in paragraph 2 is closest in meaning to ______.', ['refuse to learn the host country language', 'integrate completely by abandoning native heritage', 'create new international laws', 'travel frequently between two countries'], 'B', 'Từ vựng trong ngữ cảnh', 'Ngữ cảnh đoạn 2: "Rather than expecting newcomers to fully assimilate by relinquishing their heritage..." Cụm "by relinquishing their heritage" giải thích cách thực hiện hành động assimilate. Suy ra assimilate = hòa nhập hoàn toàn bằng cách từ bỏ văn hóa gốc (integrate completely by abandoning native heritage).', ''), Q(26, 'The word "they" in paragraph 2 refers to ______.', ['people who relocate to a foreign country', 'progressive nations', 'communication styles and values', 'educational institutions'], 'A', 'Quy chiếu (Reference)', 'Căn cứ câu ở đoạn 2: "When people relocate to a foreign country, THEY frequently encounter culture shock..." → they thay thế cho people who relocate to a foreign country.', ''), Q(27, 'The word "inclusive" in paragraph 4 is OPPOSITE in meaning to ______.', ['supportive', 'welcoming', 'exclusive', 'comprehensive'], 'C', 'Từ trái nghĩa (OPPOSITE)', 'Ngữ cảnh đoạn 4: "...fostering an inclusive environment where cultural diversity is cherished..." → inclusive mang nghĩa tích cực: bao trùm, hòa nhập, chào đón sự khác biệt. Đề yêu cầu từ TRÁI NGHĨA nên chọn exclusive (độc quyền, loại trừ, phân biệt đối xử).', ''), Q(28, 'According to paragraph 3, how do diverse cultural teams benefit multinational corporations?', ['By bringing varied perspectives that enhance problem-solving capabilities.', 'By cutting the cost of employee salaries significantly.', 'By forcing all workers to adopt a single cultural practice.', 'By eliminating the need for human management.'], 'A', 'Đọc chi tiết', 'Căn cứ đoạn 3: "...teams with varied cultural backgrounds bring unique perspectives to complex challenges." (mang lại nhiều góc nhìn độc đáo giúp nâng cao năng lực giải quyết vấn đề).', ''), Q(29, 'Which of the following is NOT true according to the passage?', ['Global perspectives in school curricula help challenge cultural stereotypes.', 'Overcoming culture shock requires patience and open-mindedness.', 'Progressive nations expect immigrants to completely abandon their native culture.', 'Multiculturalism can serve as an invaluable national asset.'], 'C', 'Câu NOT true', 'Đoạn 2 ghi rõ: "Rather than expecting newcomers to fully assimilate by relinquishing their heritage, progressive nations promote cultural integration..." Do đó khẳng định ở câu C là SAI so với bài đọc.', ''), Q(30, 'What can be inferred from the final paragraph?', ['Multiculturalism will lead to the total erasure of local languages.', 'Building an inclusive multicultural society enhances social harmony and global readiness.', 'Citizens should avoid international travel to preserve national identity.', 'Cultural diversity always causes unresolvable social conflicts.'], 'B', 'Suy luận (Inference)', 'Suy luận từ đoạn cuối: "By fostering an inclusive environment... societies can build greater social cohesion, spur innovation..." → xây dựng môi trường đa văn hóa giúp gia tăng hòa hợp xã hội và tinh thần sẵn sàng hội nhập toàn cầu.', '')]
    }, {
        id: 'g6',
        part: 3,
        skill: 'reading',
        instruction: 'Read the following passage and mark the letter A, B, C, or D to indicate the correct answer to each of the questions from 31 to 40.',
        passage: {
            title: 'Bài đọc 2 · Câu 31–40',
            text: `The 21st century is marked by an {{33|unprecedented}} surge in urbanisation. According to United Nations projections, {{32|nearly 70 percent of the world's population will reside in urban areas by 2050}}. While cities are economic powerhouses that drive technological innovation, job creation, and wealth generation, this rapid expansion has exerted immense strain on urban infrastructure and natural ecosystems. Uncontrolled urban sprawl has exacerbated air pollution, accelerated deforestation, generated mountains of solid waste, and overloaded public transportation networks.

To mitigate these {{34|detrimental}} consequences, urban planners and environmental scientists are pioneering the concept of "Smart Green Cities." This visionary urban management framework integrates cutting-edge digital technologies with sustainable ecological practices. A prime example is the deployment of Internet of Things (IoT) sensors to optimize resource consumption. {{35|Smart grids monitor energy usage in real time, automatically reducing electricity distribution during off-peak hours and seamlessly incorporating renewable energy sources such as solar and wind power}}.

Furthermore, eco-friendly urban transportation is being transformed through electrification and public transit expansion. Cities like Copenhagen and Singapore have invested heavily in extensive cycling networks, electric bus fleets, and pedestrian-friendly zones, significantly curbing greenhouse gas emissions. In parallel, green architecture is gaining momentum. Modern eco-buildings feature {{37|rooftop gardens, rainwater harvesting systems, and natural ventilation}}, which together reduce energy consumption while countering the "urban heat island" effect.

However, transitioning to smart green cities is accompanied by formidable obstacles. The primary barrier is the exorbitant upfront capital required to overhaul legacy infrastructure and install advanced digital networks. Furthermore, {{38|municipalities in developing nations often face severe budget constraints and a shortage of technical expertise}}. Experts emphasize that overcoming {{36|these}} hurdles requires strong political willpower, public-private partnerships, and active citizen participation. {{u39|Without a collective commitment to sustainable urban development, the cities of tomorrow risk becoming environmental bottlenecks rather than hubs of human prosperity.}}`
        },
        questions: [Q(31, 'Which of the following best serves as the title for the passage?', ['Smart Green Cities: Transforming Urban Landscapes for a Sustainable Future', 'The History of World Population Expansion in Rural Areas', 'Overcoming Traffic Congestion Through Public Bicycles', 'The Financial Failure of Municipal Governments in Asia'], 'A', 'Tiêu đề (Title)', 'Dạng tìm tiêu đề phù hợp nhất: toàn bộ văn bản phân tích xu hướng đô thị hóa, hệ lụy môi trường và giải pháp toàn diện "Smart Green Cities" (thành phố xanh thông minh) hướng tới tương lai phát triển bền vững.', ''), Q(32, 'According to paragraph 1, what proportion of the global population is projected to live in urban areas by 2050?', ['Less than 30 percent.', 'Exactly 50 percent.', 'Nearly 70 percent.', 'Over 90 percent.'], 'C', 'Đọc chi tiết', 'Căn cứ đoạn 1: "...nearly 70 percent of the world\'s population will reside in urban areas by 2050."', ''), Q(33, 'The word "unprecedented" in paragraph 1 is closest in meaning to ______.', ['easily predictable', 'slow and gradual', 'historically common', 'never seen or experienced before'], 'D', 'Từ vựng trong ngữ cảnh', 'Ngữ cảnh đoạn 1: "The 21st century is marked by an unprecedented surge in urbanisation." Câu ngay sau đưa dẫn chứng: dân số đô thị dự báo lên tới 70% vào năm 2050 → mức gia tăng cực lớn, chưa từng có tiền lệ. unprecedented = never seen or experienced before.', ''), Q(34, 'The word "detrimental" in paragraph 2 is OPPOSITE in meaning to ______.', ['unavoidable', 'harmful', 'destructive', 'beneficial'], 'D', 'Từ trái nghĩa (OPPOSITE)', 'Cuối đoạn 1 liệt kê hàng loạt vấn đề nghiêm trọng (ô nhiễm không khí, phá rừng, quá tải giao thông). Đầu đoạn 2: "To mitigate these detrimental consequences..." → detrimental = có hại, tiêu cực. Đề tìm từ TRÁI NGHĨA nên chọn beneficial (có lợi, hữu ích).', ''), Q(35, 'According to paragraph 2, how do smart grids contribute to energy sustainability?', ['By monitoring energy usage in real time and integrating renewable power sources.', 'By eliminating the need for electricity in public buildings.', 'By increasing energy rates during off-peak hours.', 'By banning the use of solar and wind energy.'], 'A', 'Đọc chi tiết', 'Căn cứ đoạn 2: "Smart grids monitor energy usage in real time... and seamlessly incorporating renewable energy sources such as solar and wind power."', ''), Q(36, 'The word "these" in paragraph 4 refers to ______.', ['formidable obstacles and financial barriers', 'electric bus fleets and cycling networks', 'rooftop gardens and rainwater systems', 'urban planners and scientists'], 'A', 'Quy chiếu (Reference)', 'Phân tích quy chiếu ở đoạn 4: "...transitioning to smart green cities is accompanied by formidable obstacles... Overcoming THESE hurdles requires..." → these chỉ các trở ngại lớn và rào cản tài chính đã nêu ở các câu trước.', ''), Q(37, 'Which of the following is NOT mentioned as a feature of modern eco-buildings in paragraph 3?', ['Underground nuclear power generators.', 'Rooftop gardens.', 'Rainwater harvesting systems.', 'Natural ventilation systems.'], 'A', 'Câu NOT mentioned', 'Đoạn 3 nêu các tính năng: rooftop gardens, rainwater harvesting systems, natural ventilation. Hoàn toàn KHÔNG đề cập đến underground nuclear power generators (lò phản ứng hạt nhân ngầm).', ''), Q(38, 'According to paragraph 4, what is a primary barrier faced by municipalities in developing nations?', ['Excessive land availability in metropolitan areas.', 'A complete lack of interest among citizens in green technology.', 'Severe budget constraints and a shortage of technical expertise.', 'International laws forbidding the installation of digital networks.'], 'C', 'Đọc chi tiết', 'Căn cứ đoạn 4: "...municipalities in developing nations often face severe budget constraints and a shortage of technical expertise." (ngân sách hạn hẹp và thiếu hụt chuyên gia kỹ thuật).', ''), Q(39, 'Which of the following best paraphrases the underlined sentence in paragraph 4: "Without a collective commitment to sustainable urban development, the cities of tomorrow risk becoming environmental bottlenecks rather than hubs of human prosperity."?', ['Governments should stop investing in sustainable technology altogether.', 'Future cities will automatically prosper regardless of sustainable commitment.', 'Environmental bottlenecks are preferred over economic growth in urban centers.', 'Unless everyone commits to sustainable development, future cities risk turning into environmental hazards instead of prosperous hubs.'], 'D', 'Diễn đạt lại câu (Paraphrase)', 'Câu gốc: nếu thiếu cam kết chung về phát triển bền vững, các thành phố tương lai có nguy cơ trở thành điểm nghẽn môi trường thay vì trung tâm thịnh vượng. Phương án D dùng cấu trúc Unless... chuyển tải trọn vẹn ý nghĩa này.', ''), Q(40, 'What can be inferred about the future of urban transformation from the passage?', ['Achieving sustainable urbanisation requires a comprehensive approach combining technology, capital investment, and stakeholder cooperation.', 'Digital technology alone can resolve all urban challenges without public involvement.', 'Urban migration will completely stop as people move back to rural areas.', 'Developing countries will never be able to build eco-friendly cities.'], 'A', 'Suy luận (Inference)', 'Tác giả kết luận: xây dựng đô thị xanh bền vững không chỉ dựa vào công nghệ thông minh mà còn cần nguồn lực tài chính, quyết tâm chính trị và sự hợp tác của toàn xã hội (political willpower, public-private partnerships, active citizen participation).', '')]
    }]
}, // === INSERT EXAM 02 HERE ===
// Dán thêm object đề số 02 (id: 'de02') vào đây, cùng cấu trúc với đề số 01 ở trên.
// Nút "Đề số 02" sẽ tự bật khi có đề với id 'de02'.
// (Đề số 02 đã được dán ngay bên dưới. Muốn thêm đề mới: thêm dấu phẩy sau dấu } cuối cùng rồi dán object tiếp theo.)
{
    id: 'de02',
    title: 'Đề số 02',
    subtitle: 'Ôn tập Cuối học kì I – Tiếng Anh 12',
    source: 'HOCMAI',
    duration: 50,
    parts: [{
        name: 'Điền khuyết',
        range: '1–12'
    }, {
        name: 'Sắp xếp',
        range: '13–17'
    }, {
        name: 'Hoàn thành đoạn văn',
        range: '18–22'
    }, {
        name: 'Đọc hiểu',
        range: '23–40'
    }],
    groups: [/* ---------------- PHẦN 1 ---------------- */
    {
        id: 'g1',
        part: 0,
        skill: 'grammar',
        instruction: 'Read the following announcement and mark the letter A, B, C, or D to indicate the correct option that best fits each of the numbered blanks from 1 to 6.',
        passage: {
            title: 'INTERNATIONAL YOUTH CULTURAL EXCHANGE FAIR 2025',
            text: `Are you passionate about discovering unique traditions and making international friends? Don't miss the chance to take part [[1]] our annual Cultural Exchange Fair next month! This vibrant event serves as a platform to celebrate cultural [[2]] from around the globe. Through interactive workshops, traditional performances, and cuisine stalls, we hope to foster mutual [[3]] among young people. Furthermore, student volunteers [[4]] to organize the festival will receive official certificates of participation. Join us to broaden your global horizons and help [[5]] positive cross-cultural relationships. Youth leaders are expected to play a pivotal role [[6]] building an inclusive community for everyone!`
        },
        questions: [Q(1, '', ['on', 'in', 'at', 'with'], 'B', 'Cụm động từ cố định', 'Dựa vào cấu trúc cụm động từ cố định take part IN something (tham gia vào việc gì). Văn cảnh kêu gọi học sinh tham gia Hội chợ Giao lưu Văn hóa nên giới từ "in" là lựa chọn duy nhất chính xác.', ''), Q(2, '', ['biography', 'urbanisation', 'heritage', 'overtime'], 'C', 'Từ vựng Unit 2 – Cultural Diversity', 'Cụm từ cố định cultural heritage (di sản văn hóa) thuộc chủ đề Unit 2 (Global Success). Các phương án khác không phù hợp ngữ nghĩa: biography (tiểu sử), urbanisation (đô thị hóa), overtime (giờ làm thêm).', ''), Q(3, '', ['appreciation', 'appreciate', 'appreciative', 'appreciatively'], 'A', 'Từ loại (Word form)', 'Xét về từ loại, sau tính từ mutual (lẫn nhau) bắt buộc cần một danh từ. appreciation (sự trân trọng) hoàn toàn phù hợp về cấu trúc và ý nghĩa của câu (thúc đẩy sự trân trọng lẫn nhau).', ''), Q(4, '', ['which aimed', 'aimed', 'to aim', 'aiming'], 'D', 'Rút gọn mệnh đề quan hệ', 'Đây là hiện tượng rút gọn mệnh đề quan hệ mang nghĩa chủ động. Câu gốc là "volunteers who aim to organize..." (những tình nguyện viên hướng tới việc tổ chức...), được rút gọn đại từ quan hệ và động từ chuyển thành V-ing là aiming.', ''), Q(5, '', ['turn down', 'bring about', 'look up', 'carry on'], 'B', 'Cụm động từ (Phrasal verb)', 'Xét nghĩa của các cụm động từ: bring about mang nghĩa "tạo ra, mang lại" (hệ quả, sự thay đổi tích cực). Các từ còn lại: turn down (từ chối), look up (tra cứu), carry on (tiếp tục) không khớp với ngữ cảnh "mang lại/tạo ra các mối quan hệ liên văn hóa".', ''), Q(6, '', ['for', 'to', 'in', 'about'], 'C', 'Collocation nâng cao', 'Áp dụng cụm từ cố định nâng cao: play a pivotal/key role IN (doing) something (đóng vai trò nòng cốt trong việc làm gì). Ở đây là vai trò nòng cốt trong việc xây dựng một cộng đồng hòa nhập.', '')]
    }, {
        id: 'g2',
        part: 0,
        skill: 'grammar',
        instruction: 'Read the following short article and mark the letter A, B, C, or D to indicate the correct option that best fits each of the numbered blanks from 7 to 12.',
        passage: {
            title: 'RENEWABLE ENERGY AND THE PATH TO SUSTAINABILITY',
            text: `As global climate change threatens natural ecosystems, transitioning to clean energy has become an urgent priority. While environmental scientists [[7]] experiments on renewable solar panels last year, they discovered a groundbreaking method to boost energy efficiency. Adopting solar and wind power helps drastically diminish our ecological carbon [[8]]. Environmental policy experts strongly advocate that government subsidies [[9]] allocated to clean technology projects. Interestingly, [[10]] efficiently we utilize renewable energy, the less dependent our economy becomes on polluting fossil fuels. Governments are enacting strict regulations [[11]] curtailing industrial emissions before 2030. Energy from natural sources is virtually [[12]]; investing in it today ensures long-term economic stability and environmental resilience.`
        },
        questions: [Q(7, '', ['were conducting', 'conducted', 'had conducted', 'have conducted'], 'A', 'Phối hợp thì QKTD – QKĐ', 'Sự phối hợp thì với liên từ "While": diễn tả một hành động đang diễn ra trong quá khứ kéo dài (were conducting – đang tiến hành thí nghiệm) thì một hành động khác xen vào (phát hiện ra phương pháp mới – discovered).', ''), Q(8, '', ['sprawl', 'vacancy', 'footprint', 'habitat'], 'C', 'Từ vựng chủ đề môi trường', 'Thuật ngữ sinh thái carbon footprint (dấu chân carbon / tổng lượng khí nhà kính phát thải). Việc áp dụng năng lượng tái tạo giúp giảm thiểu triệt để chỉ số này của con người.', ''), Q(9, '', ['are', 'being', 'were', 'be'], 'D', 'Thức giả định (Subjunctive)', 'Câu giả định với động từ "advocate" (ủng hộ, chủ trương). Cấu trúc chuẩn là advocate that + S + (should) + V-nguyên thể. Do chủ ngữ "government subsidies" (tiền trợ cấp) chịu tác động phân bổ nên động từ chia ở thể bị động: (should) be + V-p2 → be allocated.', ''), Q(10, '', ['More', 'The more', 'The most', 'As more'], 'B', 'So sánh kép (Double comparatives)', 'Dấu hiệu nhận biết là cấu trúc so sánh kép qua cụm "...the less dependent..." ở vế sau. Công thức: The + so sánh hơn + S + V, the + so sánh hơn + S + V (Càng... thì càng...).', ''), Q(11, '', ['with a view to', 'in place of', 'on account of', 'in terms of'], 'A', 'Cụm giới từ nâng cao', 'Ngữ cảnh câu chỉ mục đích của việc ban hành các quy định nghiêm ngặt. Cụm giới từ nâng cao with a view to + V-ing (với mục đích làm gì / nhằm mục đích gì) ghép với "curtailing" (cắt giảm) tạo thành cấu trúc mạch lạc và chuẩn xác nhất.', ''), Q(12, '', ['obsolete', 'biodegradable', 'inexhaustible', 'repetitive'], 'C', 'Từ vựng nâng cao', 'Dựa vào vế sau "đảm bảo sự ổn định kinh tế lâu dài", ta cần một tính từ miêu tả tính chất bền vững, vô tận của nguồn năng lượng tự nhiên. inexhaustible (không bao giờ cạn kiệt, vô tận) là lựa chọn tối ưu nhất.', '')]
    }, /* ---------------- PHẦN 2 ---------------- */
    {
        id: 'g3',
        part: 1,
        skill: 'order',
        passage: null,
        instruction: 'Mark the letter A, B, C, or D to indicate the best arrangement of utterances / sentences to make a meaningful exchange or text.',
        questions: [Q(13, 'Sắp xếp hội thoại:', ['c - b - a', 'b - c - a', 'a - b - c', 'c - a - b'], 'A', 'Sắp xếp hội thoại', 'Theo mạch hội thoại tự nhiên: (c) Peter mở lời hỏi về kế hoạch tham gia chiến dịch → (b) Linda đáp lại bằng hành động cụ thể là mang túi mua sắm riêng → (a) Peter tán thành và khen ngợi ý tưởng đó là tuyệt vời.', '', {
            lines: ['a. Peter: That\'s a great idea! Switching to reusable bags makes a huge difference.', 'b. Linda: I\'m trying to reduce my plastic waste by bringing my own shopping bags.', 'c. Peter: How do you plan to contribute to our school\'s Green Campaign?']
        }), Q(14, 'Sắp xếp hội thoại:', ['a - c - b', 'b - c - a', 'c - b - a', 'c - a - b'], 'C', 'Sắp xếp hội thoại', 'Logic giao tiếp: (c) David chia sẻ sự lo lắng về buổi phỏng vấn ngày mai → (b) Anna lập tức đưa ra lời khuyên thực tế (nhấn mạnh kỹ năng và tập phỏng vấn) → (a) David cảm ơn và cho biết bước hành động tiếp theo của mình.', '', {
            lines: ['a. David: Thanks for the tip! I\'ll make sure to review the company\'s recent projects thoroughly.', 'b. Anna: You should highlight your problem-solving skills and practice mock interview questions.', 'c. David: I have an important job interview at a tech company tomorrow, but I feel quite nervous.']
        }), Q(15, 'Sắp xếp đoạn văn (Urban Transit):', ['d - b - a - e - c', 'd - a - b - e - c', 'b - d - a - e - c', 'd - b - e - a - c'], 'A', 'Sắp xếp đoạn văn', 'Đoạn văn lập luận theo cấu trúc Nguyên nhân – Hệ quả: (d) mở bài nêu hiện tượng đô thị hóa → (b) áp lực lên hạ tầng do mật độ dân số cao → (a) hậu quả trực tiếp là quá tải phương tiện công cộng (As a result) → (e) tác hại sâu hơn của tình trạng kẹt xe này (This severe traffic congestion...) → (c) chốt lại bằng đề xuất giải pháp của chính quyền (Therefore).', '', {
            lines: ['a. As a result, public buses and metro lines are perpetually overcrowded during rush hours.', 'b. High population density in metropolitan areas puts immense strain on existing transport infrastructure.', 'c. Therefore, municipal authorities must urgently expand eco-friendly transit networks and cycle lanes.', 'd. Urbanisation has brought millions of rural migrants into major cities over the past decade.', 'e. This severe traffic congestion not only wastes valuable commuting time but also elevates air pollution.']
        }), Q(16, 'Sắp xếp đoạn văn (tiểu sử):', ['e - b - a - c - d', 'b - e - a - c - d', 'b - a - e - c - d', 'e - a - b - c - d'], 'B', 'Sắp xếp đoạn văn', 'Theo bố cục chuẩn của một bài tiểu sử (Biography): (b) câu chủ đề giới thiệu tầm vóc nhân vật Marie Curie → (e) thông tin về quê quán và xuất phát điểm → (a) những thành tựu rực rỡ nhất trong sự nghiệp (2 giải Nobel) → (c) ý chí vượt qua nghịch cảnh → (d) khẳng định di sản sống mãi với thế hệ tương lai (Today...).', '', {
            lines: ['a. She was awarded two Nobel Prizes in different scientific fields for her groundbreaking discoveries in radioactivity.', 'b. Marie Curie is revered globally as one of the most remarkable female scientists in human history.', 'c. Despite facing severe hardship and gender discrimination, her relentless passion for research never wavered.', 'd. Today, her monumental legacy continues to inspire countless young researchers across the globe.', 'e. Born in Warsaw, Poland, she moved to Paris to pursue higher education in physics and mathematics.']
        }), Q(17, 'Sắp xếp đoạn văn (Lifelong Learning):', ['a - c - b - d - e', 'c - a - d - b - e', 'c - b - a - d - e', 'c - a - b - d - e'], 'D', 'Sắp xếp đoạn văn', 'Tư duy diễn dịch của đoạn văn: (c) tuyên bố chủ đề: tốt nghiệp đại học không còn là điểm kết thúc → (a) giải thích lý do vì sự phát triển của công nghệ → (b) cảnh báo hệ quả nghiêm trọng nếu không cập nhật kỹ năng (Consequently) → (d) giải pháp học tập suốt đời (Embracing lifelong learning) mang lại lợi ích → (e) lời kết luận tổng kết lại (Ultimately).', '', {
            lines: ['a. Rapid technological advancement is constantly changing the skills required in the modern job market.', 'b. Consequently, professionals who refuse to update their skills risk becoming obsolete in their careers.', 'c. In today\'s digital era, completing formal university education is no longer the end of learning.', 'd. Embracing lifelong learning enables workers to acquire practical digital competencies and adapt swiftly.', 'e. Ultimately, continuous self-improvement is the most reliable strategy to secure professional success.']
        })]
    }, /* ---------------- PHẦN 3 ---------------- */
    {
        id: 'g4',
        part: 2,
        skill: 'reading',
        instruction: 'Read the following passage and mark the letter A, B, C, or D to indicate the correct option that best fits each of the numbered blanks from 18 to 22.',
        passage: {
            title: 'RURAL-URBAN MIGRATION AND URBAN DEVELOPMENT',
            text: `Over the past few decades, the movement of workers from rural countrysides to metropolitan centers has accelerated dramatically. Large numbers of young adults leave their rural hometowns, [[18]]. This rapid population shift causes major cities to expand at an unprecedented rate, [[19]]. To mitigate the negative impacts of overpopulation, [[20]]. Furthermore, regional investment should be directed toward rural healthcare and educational institutions [[21]]. Only when economic growth is distributed equitably across both urban and rural zones [[22]].`
        },
        questions: [Q(18, '', ['who driven by the pursuit of higher wages and better healthcare', 'whose driving by the pursuit of higher wages and better healthcare', 'driven by the pursuit of higher wages and better healthcare', 'which drive by the pursuit of higher wages and better healthcare'], 'C', 'Rút gọn mệnh đề quan hệ (bị động)', 'Vị trí này cần một mệnh đề quan hệ rút gọn bổ nghĩa cho danh từ "young adults". Dạng rút gọn bị động driven by... (được thúc đẩy bởi việc tìm kiếm mức lương cao hơn...) là chính xác nhất về mặt ngữ pháp.', ''), Q(19, '', ['resulting in severe congestion and strain on public infrastructure', 'which resulting in severe congestion and strain on public infrastructure', 'resulted in severe congestion and strain on public infrastructure', 'to result in severe congestion and strain on public infrastructure'], 'A', 'Rút gọn mệnh đề (V-ing chỉ kết quả)', 'Rút gọn mệnh đề chỉ hệ quả của cả một sự việc phía trước (tương đương cấu trúc which results in). Cấu trúc phân từ hiện tại resulting in (dẫn đến hệ quả là...) nối mạch câu một cách tự nhiên và chính xác.', ''), Q(20, '', ['which municipal governments must implement comprehensive urban development strategies', 'municipal governments must implement comprehensive urban development strategies', 'for municipal governments to implementing comprehensive urban development strategies', 'that municipal governments implementing comprehensive urban development strategies'], 'B', 'Cấu trúc câu', 'Sau cụm trạng ngữ chỉ mục đích "To mitigate the negative impacts...", câu cần một mệnh đề chính độc lập hoàn chỉnh có cấu trúc: Chủ ngữ (municipal governments) + Động từ (must implement) + Tân ngữ. Phương án B đáp ứng đủ điều kiện này.', ''), Q(21, '', ['so that rural areas can offer comparable economic opportunities', 'in order to rural areas offering comparable economic opportunities', 'because rural areas can offer comparable economic opportunities', 'despite rural areas offering comparable economic opportunities'], 'A', 'Mệnh đề chỉ mục đích', 'Cần một mệnh đề chỉ mục đích liên kết chặt chẽ ý nghĩa việc đầu tư với hiệu quả mang lại. Cấu trúc so that + S + can + V (để mà các vùng nông thôn có thể...) đáp ứng hoàn hảo về mặt ngữ pháp lẫn logic.', ''), Q(22, '', ['a sustainable balance between rural stability and urban growth will achieve', 'a sustainable balance between rural stability and urban growth achieving', 'that a sustainable balance between rural stability and urban growth is achieved', 'will a sustainable balance between rural stability and urban growth be achieved'], 'D', 'Đảo ngữ (Only when)', 'Đây là cấu trúc đảo ngữ kinh điển với Only when đứng đầu câu. Công thức: Only when + mệnh đề phụ, trợ động từ/khuyết thiếu + S + V (mệnh đề chính). Do đó vế chính phải đảo "will" lên trước chủ ngữ "a sustainable balance" và động từ chính chia bị động "be achieved".', '')]
    }, /* ---------------- PHẦN 4 ---------------- */
    {
        id: 'g5',
        part: 3,
        skill: 'reading',
        instruction: 'Read the following passage and mark the letter A, B, C, or D to indicate the correct answer to each of the questions from 23 to 30.',
        passage: {
            title: 'Bài đọc 1 · Câu 23–30',
            text: `In the contemporary global economy, the traditional employment model of holding a single lifelong job until retirement has virtually disappeared. Driven by rapid technological progress, artificial intelligence, and corporate restructuring, the skills required in the modern workplace are evolving at an unprecedented pace. Consequently, lifelong learning has shifted from being a desirable self-improvement option to an absolute necessity for career survival.

To remain competitive, modern workers must engage in continuous reskilling and upskilling. {{24|Reskilling involves learning entirely new skill sets to transition into different occupational roles, whereas upskilling focuses on enhancing existing competencies to adapt to technological changes within one's current career}}. For instance, administrative staff are now required to master digital management software, and marketing professionals must analyze complex consumer data using automated algorithms. Those who refuse to adapt risk seeing their professional expertise become {{25|obsolete}}.

Beyond technical qualifications, employers increasingly prioritize cognitive soft skills. While routine clerical tasks can be seamlessly automated by artificial intelligence, human qualities such as {{28|critical thinking, emotional intelligence, cross-cultural collaboration, and creative problem-solving remain}} {{27|irreplaceable}}. Workforce experts emphasize that an individual's adaptability - {{26|their}} willingness to step out of their comfort zone and unlearn outdated habits - is the single most reliable predictor of long-term professional success.

Governments and educational institutions are responding to this trend by establishing flexible learning frameworks. Online micro-credential courses, professional certification programs, and evening workshops {{30|allow adult learners to balance continuous study with demanding full-time work schedules}}. Ultimately, taking personal ownership of professional growth is essential for navigating the dynamic career landscape of the 21st century.`
        },
        questions: [Q(23, 'What is the primary topic of the passage?', ['The financial costs of enrolling in evening adult education classes.', 'The imperative of lifelong learning and adaptability in an automated world.', 'How artificial intelligence completely replaces human workers in offices.', 'The history of traditional retirement benefits in developed countries.'], 'B', 'Ý chính (Main idea)', 'Câu hỏi tìm ý chính. Xuyên suốt bài đọc, tác giả phân tích sự biến mất của mô hình việc làm cũ, từ đó nhấn mạnh tính bắt buộc (imperative) của việc học tập suốt đời (lifelong learning) cùng khả năng thích ứng trong thời đại tự động hóa.', ''), Q(24, 'According to paragraph 2, what is the main difference between reskilling and upskilling?', ['Reskilling is only for young graduates, whereas upskilling is for retirees.', 'Reskilling focuses on physical labor, while upskilling focuses on soft skills.', 'Upskilling requires moving abroad, whereas reskilling is done online.', 'Reskilling involves learning new skills for a new role, while upskilling enhances existing skills.'], 'D', 'Đọc chi tiết', 'Sự khác biệt được phân định rất rõ ở đoạn 2: "Reskilling involves learning entirely new skill sets to transition into different occupational roles, whereas upskilling focuses on enhancing existing competencies..." (học lại toàn bộ kỹ năng để làm vai trò mới so với việc nâng cấp kỹ năng hiện tại).', ''), Q(25, 'The word "obsolete" in paragraph 2 is closest in meaning to ______.', ['internationally recognized', 'extremely easy to operate', 'no longer useful or out of date', 'highly profitable and in demand'], 'C', 'Từ vựng trong ngữ cảnh', 'Dựa vào ngữ cảnh đoạn 2, những ai từ chối thích ứng (refuse to adapt) sẽ đối mặt với nguy cơ chuyên môn của mình trở nên "obsolete". Ta suy luận ngay được từ này mang nghĩa tiêu cực là "lỗi thời, không còn giá trị sử dụng" (no longer useful or out of date).', ''), Q(26, 'The word "their" in paragraph 3 refers to ______.', ['an individual\'s', 'educational institutions', 'automated algorithms', 'routine clerical tasks'], 'A', 'Quy chiếu (Reference)', 'Trong câu "...an individual\'s adaptability – THEIR willingness to step out of their comfort zone...", đại từ "their" quy chiếu trực tiếp cho cụm danh từ "an individual\'s" ngay phía trước, nhấn mạnh sự sẵn sàng bước ra vùng an toàn của chính cá nhân đó.', ''), Q(27, 'The word "irreplaceable" in paragraph 3 is OPPOSITE in meaning to ______.', ['essential', 'substitutable', 'unique', 'valuable'], 'B', 'Từ trái nghĩa (OPPOSITE)', 'Ngữ cảnh đoạn 3 khẳng định máy móc có thể dễ dàng thay thế các công việc giấy tờ, nhưng phẩm chất con người là "irreplaceable" (không thể thay thế). Chú ý yêu cầu tìm từ TRÁI NGHĨA (OPPOSITE), phương án chính xác phải là "substitutable" (có thể thay thế được).', ''), Q(28, 'According to paragraph 3, which of the following skills is irreplaceable by artificial intelligence?', ['Routine paper printing and basic filing.', 'Manual data typing into simple spreadsheets.', 'Creative problem-solving and emotional intelligence.', 'Basic mathematical calculations.'], 'C', 'Đọc chi tiết', 'Đối chiếu với đoạn 3: "...human qualities such as critical thinking, emotional intelligence, cross-cultural collaboration, and creative problem-solving remain irreplaceable." (những phẩm chất như tư duy phản biện, trí tuệ cảm xúc và giải quyết vấn đề sáng tạo vẫn không thể bị thay thế).', ''), Q(29, 'Which of the following is NOT mentioned in the passage?', ['Governments ban workers from changing careers after the age of forty.', 'Online micro-credential courses allow adult learners to study flexibly.', 'Marketing professionals now need to analyze data using automated algorithms.', 'Traditional lifelong employment models have largely vanished.'], 'A', 'Câu NOT mentioned', 'Dạng bài tìm thông tin KHÔNG có trong văn bản. Thông tin "Chính phủ cấm người lao động chuyển đổi nghề nghiệp sau 40 tuổi" (phương án A) là bịa đặt và hoàn toàn không được nhắc đến. Các phương án B, C, D đều xuất hiện ở các đoạn 4, 2 và 1.', ''), Q(30, 'What can be inferred about adult learners from the final paragraph?', ['They rely entirely on employers to pay for their learning courses.', 'They prefer physical textbooks over modern digital platforms.', 'They must quit their full-time jobs to obtain university degrees.', 'Flexible certification programs help them balance study with work commitments.'], 'D', 'Suy luận (Inference)', 'Câu hỏi suy luận. Ở đoạn cuối, tác giả đề cập các mô hình học tập linh hoạt cho phép người học lớn tuổi "balance continuous study with demanding full-time work schedules". Từ đó rút ra kết luận: các chứng chỉ linh hoạt giúp họ tìm được sự cân bằng giữa việc học tập và nghĩa vụ công việc vất vả.', '')]
    }, {
        id: 'g6',
        part: 3,
        skill: 'reading',
        instruction: 'Read the following passage and mark the letter A, B, C, or D to indicate the correct answer to each of the questions from 31 to 40.',
        passage: {
            title: 'Bài đọc 2 · Câu 31–40',
            text: `Marine plastic pollution has escalated into one of the most pressing ecological crises of the 21st century. According to environmental estimates from the United Nations Environment Programme (UNEP), {{32|over 11 million metric tons of plastic waste enter the world's oceans annually}}, a figure projected to triple by 2040 if current consumption patterns persist. Non-biodegradable synthetic polymers fragment over time into microplastics, which {{33|permeate}} marine food webs, poison marine organisms, and ultimately pose severe health risks to human consumers through bioaccumulation.

The root cause of this systemic crisis lies in the traditional linear economic model—famously summarized as {{38|"take, make, use, and dispose."}} Single-use plastic packaging, designed for fleeting convenience, is discarded within minutes but endures in natural ecosystems for centuries. Traditional waste management strategies, such as landfilling and incineration, have proven utterly {{34|inadequate}} in combating the sheer volume of global plastic waste. {{37|Incineration releases toxic greenhouse gases and dioxins, whereas landfills frequently leak hazardous chemical additives into groundwater systems}}.

In response, environmental researchers and policymakers are strongly advocating a systemic shift toward a "Circular Economy." Unlike the linear framework, a circular approach prioritizes eco-design, material durability, reuse, and complete closed-loop recycling. Under {{36|this paradigm}}, {{u39|products are deliberately engineered from the outset to be disassembled, repaired, and reprocessed without diminishing material quality}}. Major multinational packaging brands are facing stringent regulatory mandates to replace virgin petroleum-based plastics with marine-degradable biopolymers derived from seaweed and plant starches.

Crucially, achieving a plastic-free ocean necessitates comprehensive policy enforcement alongside technological innovations. {{35|Legislation enforcing Extended Producer Responsibility (EPR) holds manufacturers financially liable for the entire lifecycle of their packaging}}, forcing them to fund collection and recycling systems. While transitioning to a circular economy demands substantial initial financial investment, it ultimately safeguards ocean biodiversity, mitigates climate risks, and generates green employment opportunities worldwide.`
        },
        questions: [Q(31, 'Which of the following best serves as the title for the passage?', ['The History of Petroleum Extraction in Ocean Basins', 'Transitioning to a Circular Economy: A Sustainable Remedy for Ocean Plastic', 'How Marine Animals Adapt to Plastic Floating Islands', 'The Financial Profits of Single-Use Plastic Manufacturers'], 'B', 'Tiêu đề (Title)', 'Bài viết đi từ việc mổ xẻ căn nguyên của rác thải nhựa đại dương (mô hình kinh tế tuyến tính ở đoạn 1, 2) đến việc phân tích sâu "Kinh tế tuần hoàn" (đoạn 3, 4) như một phương thuốc cứu cánh vĩ mô. Do đó, phương án bao quát và thâu tóm được cốt lõi bài viết nhất là sự chuyển đổi sang mô hình phát triển bền vững này.', ''), Q(32, 'According to paragraph 1, how much plastic waste enters the oceans each year?', ['Exactly 3 million metric tons.', 'Less than 500,000 metric tons.', 'Over 11 million metric tons.', 'Over 100 billion metric tons.'], 'C', 'Đọc chi tiết', 'Số liệu được trình bày minh bạch ngay ở đoạn 1: "...over 11 million metric tons of plastic waste enter the world\'s oceans annually..." (hơn 11 triệu tấn rác thải nhựa đổ vào các đại dương mỗi năm).', ''), Q(33, 'The word "permeate" in paragraph 1 is closest in meaning to ______.', ['spread throughout or penetrate', 'build artificial dams', 'destroy instantly', 'filter out completely'], 'A', 'Từ vựng trong ngữ cảnh', 'Ngữ cảnh đoạn 1 mô tả vi nhựa (microplastics) trôi dạt trên biển và "...permeate marine food webs..." (đi vào lưới thức ăn trên biển). Động từ "permeate" mô tả quá trình thâm nhập, lan tỏa ngấm ngầm vào từng lớp của hệ sinh thái, đồng nghĩa với "spread throughout or penetrate".', ''), Q(34, 'The word "inadequate" in paragraph 2 is OPPOSITE in meaning to ______.', ['hazardous', 'insufficient', 'detrimental', 'effective / sufficient'], 'D', 'Từ trái nghĩa (OPPOSITE)', 'Ngữ cảnh đoạn 2 đánh giá các phương pháp xử lý rác truyền thống (như bãi rác, đốt rác) là "inadequate" (không thỏa đáng, không hiệu quả, bất cập) khi đối phó với lượng rác khổng lồ. Từ trái nghĩa bắt buộc phải mang nét nghĩa tích cực: "effective / sufficient" (hiệu quả, đủ khả năng giải quyết vấn đề).', ''), Q(35, 'According to paragraph 4, what is the core mechanism of Extended Producer Responsibility (EPR)?', ['Banning consumers from buying any bottled products.', 'Holding manufacturers financially accountable for packaging lifecycles.', 'Forcing developing countries to import plastic waste.', 'Subsidizing petroleum companies to produce cheaper plastics.'], 'B', 'Đọc chi tiết', 'Khi đọc quét (scan) từ khóa EPR ở đoạn 4, ta bắt gặp câu: "Legislation enforcing Extended Producer Responsibility (EPR) holds manufacturers financially liable for the entire lifecycle of their packaging..." (buộc các nhà sản xuất phải chịu trách nhiệm tài chính cho toàn bộ vòng đời bao bì của họ).', ''), Q(36, 'The phrase "this paradigm" in paragraph 3 refers to ______.', ['traditional incineration', 'petroleum extraction', 'the linear economic model', 'the circular economy model'], 'D', 'Quy chiếu (Reference)', 'Câu phía trước đang tập trung phân tích sự dịch chuyển sang "Mô hình Kinh tế Tuần hoàn" (Circular Economy). Khi viết "Under THIS PARADIGM...", tác giả dùng từ "paradigm" (mô hình chuẩn / hệ hình) để quy chiếu thay thế cho mô hình kinh tế tuần hoàn vừa nhắc đến.', ''), Q(37, 'Which of the following is NOT mentioned in paragraph 2 as a drawback of traditional waste disposal?', ['Landfills generate clean renewable solar power.', 'Incineration releases toxic greenhouse gases.', 'Landfills leak hazardous chemicals into groundwater.', 'Single-use plastics endure in ecosystems for centuries.'], 'A', 'Câu NOT mentioned', 'Đọc lướt đoạn 2, các tác hại của mô hình cũ được nêu rõ là phát thải khí độc khi đốt, rò rỉ hóa chất ra mạch nước ngầm và tồn tại dai dẳng hàng thế kỷ. Lựa chọn "Bãi rác tạo ra năng lượng mặt trời sạch" (phương án A) hoàn toàn sai với thông điệp văn bản.', ''), Q(38, 'According to paragraph 2, what defines the "linear economic model"?', ['Zero-waste production powered by wind energy.', 'Community-based organic composting.', 'A "take, make, use, and dispose" pattern.', 'A closed-loop system of perpetual recycling.'], 'C', 'Đọc chi tiết', 'Đặc trưng cốt lõi của mô hình này được định nghĩa rất rành mạch ở ngay đầu đoạn 2: "...traditional linear economic model—famously summarized as \'take, make, use, and dispose.\'" (mô hình kinh tế tuyến tính truyền thống, được tóm tắt nổi tiếng là "khai thác, sản xuất, sử dụng và vứt bỏ").', ''), Q(39, 'Which of the following best paraphrases the statement: "Products are deliberately engineered from the outset to be disassembled, repaired, and reprocessed without diminishing material quality" in paragraph 3?', ['Items are created to be thrown away immediately after a single use.', 'Products are intentionally designed from the beginning so they can be easily taken apart, repaired, and recycled without losing material quality.', 'Manufacturers design goods that cannot be repaired under any circumstances.', 'Products are made from cheap metals that melt easily at low temperatures.'], 'B', 'Diễn đạt lại câu (Paraphrase)', 'Áp dụng kỹ năng nhận diện cấu trúc tương đương: cụm "deliberately engineered from the outset" được viết lại thành "intentionally designed from the beginning" (chủ đích thiết kế ngay từ ban đầu); và chuỗi "disassembled, repaired, and reprocessed without diminishing material quality" đồng nghĩa hoàn hảo với "taken apart, repaired, and recycled without losing material quality".', ''), Q(40, 'What can be inferred about the transition to a circular economy from the final paragraph?', ['It requires no initial capital investment from private corporations.', 'It will cause widespread job losses across environmental sectors.', 'It is impossible to implement without completely banning technology.', 'It delivers long-term ecological and economic benefits despite initial setup costs.'], 'D', 'Suy luận (Inference)', 'Câu suy luận mức độ cao: ở đoạn cuối, tác giả thừa nhận quá trình chuyển đổi đòi hỏi sự đầu tư ban đầu cực lớn ("demands substantial initial financial investment"), nhưng ngay sau đó khẳng định nó sẽ bảo vệ đa dạng sinh học, giảm rủi ro khí hậu và tạo ra việc làm xanh toàn cầu. Kết luận: lợi ích lâu dài về sinh thái và kinh tế vượt lên trên chi phí thiết lập ban đầu (delivers long-term benefits despite initial setup costs).', '')]
    }]
}];
/* ===== FLASHCARD: từ vựng / collocation / idiom rút từ Đề 01 + Đề 02 ===== */
const VOCAB = [{
    w: 'single-use',
    p: 'adj',
    m: 'dùng một lần',
    ex: 'Students are encouraged to eliminate single-use plastics, such as disposable cutlery.',
    src: 'Đề 01'
}, {
    w: 'cut down on',
    p: 'phrasal verb',
    m: 'cắt giảm (mức tiêu thụ / sử dụng)',
    ex: 'To conserve energy, remember to cut down on unnecessary electricity use.',
    src: 'Đề 01'
}, {
    w: 'pave the way for',
    p: 'idiom',
    m: 'mở đường / tạo tiền đề cho',
    ex: 'Together, we can pave the way for a cleaner, greener future.',
    src: 'Đề 01'
}, {
    w: 'in line with',
    p: 'prep. phrase',
    m: 'phù hợp với, tương thích với',
    ex: 'Internships directly in line with current industry standards will prepare graduates for the future.',
    src: 'Đề 01'
}, {
    w: 'assimilate',
    p: 'verb',
    m: 'hòa nhập hoàn toàn (và từ bỏ nét văn hóa gốc)',
    ex: 'Newcomers are no longer expected to fully assimilate by relinquishing their heritage.',
    src: 'Đề 01'
}, {
    w: 'inclusive',
    p: 'adj',
    m: 'bao trùm, hòa nhập (trái nghĩa: exclusive)',
    ex: 'Societies foster an inclusive environment where cultural diversity is cherished.',
    src: 'Đề 01'
}, {
    w: 'unprecedented',
    p: 'adj',
    m: 'chưa từng có tiền lệ',
    ex: 'The 21st century is marked by an unprecedented surge in urbanisation.',
    src: 'Đề 01 · Đề 02'
}, {
    w: 'detrimental',
    p: 'adj',
    m: 'có hại (trái nghĩa: beneficial)',
    ex: 'Planners want to mitigate these detrimental consequences of rapid expansion.',
    src: 'Đề 01'
}, {
    w: 'obsolete',
    p: 'adj',
    m: 'lỗi thời, không còn dùng được',
    ex: 'Don\'t let your knowledge become obsolete; lifelong learning is the key.',
    src: 'Đề 01 · Đề 02'
}, {
    w: 'irreplaceable',
    p: 'adj',
    m: 'không thể thay thế (trái nghĩa: substitutable)',
    ex: 'Critical thinking and emotional intelligence remain irreplaceable.',
    src: 'Đề 02'
}, {
    w: 'permeate',
    p: 'verb',
    m: 'thấm vào, lan tỏa khắp',
    ex: 'Microplastics permeate marine food webs and poison marine organisms.',
    src: 'Đề 02'
}, {
    w: 'carbon footprint',
    p: 'noun phrase',
    m: 'dấu chân carbon (tổng lượng khí nhà kính phát thải)',
    ex: 'Adopting solar and wind power helps diminish our ecological carbon footprint.',
    src: 'Đề 02'
}, {
    w: 'with a view to',
    p: 'prep. phrase',
    m: 'nhằm mục đích (+ V-ing)',
    ex: 'Governments are enacting strict regulations with a view to curtailing industrial emissions.',
    src: 'Đề 02'
}, {
    w: 'inexhaustible',
    p: 'adj',
    m: 'vô tận, không bao giờ cạn',
    ex: 'Energy from natural sources is virtually inexhaustible.',
    src: 'Đề 02'
}, {
    w: 'vacancy',
    p: 'noun',
    m: 'vị trí còn trống / đang tuyển (job vacancies)',
    ex: 'Many industries have a high number of job vacancies for multi-skilled candidates.',
    src: 'Đề 01'
}, {
    w: 'sustainability',
    p: 'noun',
    m: 'sự phát triển bền vững',
    ex: 'The campaign aims to promote sustainability among young people.',
    src: 'Đề 01'
}, {
    w: 'compost',
    p: 'noun',
    m: 'phân hữu cơ (ủ từ rác hữu cơ)',
    ex: 'Student-led projects turn organic waste into high-quality compost.',
    src: 'Đề 01'
}, {
    w: 'heritage',
    p: 'noun',
    m: 'di sản, truyền thống văn hóa',
    ex: 'The fair celebrates cultural heritage from around the globe.',
    src: 'Đề 02'
}, {
    w: 'appreciation',
    p: 'noun',
    m: 'sự trân trọng, thấu hiểu (mutual appreciation)',
    ex: 'Workshops foster mutual appreciation among young people.',
    src: 'Đề 02'
}, {
    w: 'bring about',
    p: 'phrasal verb',
    m: 'gây ra, mang lại',
    ex: 'Youth volunteers help bring about positive cross-cultural relationships.',
    src: 'Đề 02'
}, {
    w: 'play a pivotal role in',
    p: 'collocation',
    m: 'đóng vai trò then chốt trong',
    ex: 'Youth leaders are expected to play a pivotal role in building an inclusive community.',
    src: 'Đề 02'
}, {
    w: 'mitigate',
    p: 'verb',
    m: 'giảm nhẹ, làm dịu bớt',
    ex: 'To mitigate these detrimental consequences, planners are pioneering Smart Green Cities.',
    src: 'Đề 01 · Đề 02'
}, {
    w: 'exacerbate',
    p: 'verb',
    m: 'làm trầm trọng thêm',
    ex: 'Uncontrolled urban sprawl has exacerbated air pollution.',
    src: 'Đề 01'
}, {
    w: 'curb',
    p: 'verb',
    m: 'kiềm chế, hạn chế',
    ex: 'Cycling networks and electric buses are significantly curbing greenhouse gas emissions.',
    src: 'Đề 01'
}, {
    w: 'formidable',
    p: 'adj',
    m: 'đáng gờm, khó khăn to lớn',
    ex: 'Transitioning to smart green cities is accompanied by formidable obstacles.',
    src: 'Đề 01'
}, {
    w: 'culture shock',
    p: 'noun phrase',
    m: 'cú sốc văn hóa',
    ex: 'Newcomers frequently encounter culture shock when they relocate abroad.',
    src: 'Đề 01'
}, {
    w: 'upskilling / reskilling',
    p: 'noun',
    m: 'nâng cao kỹ năng hiện có / học kỹ năng hoàn toàn mới',
    ex: 'Upskilling enhances existing competencies, whereas reskilling means learning entirely new skill sets.',
    src: 'Đề 02'
}, {
    w: 'advocate',
    p: 'verb',
    m: 'ủng hộ, chủ trương (advocate that + S + V-bare)',
    ex: 'Experts strongly advocate that government subsidies be allocated to clean technology.',
    src: 'Đề 02'
}, {
    w: 'curtail',
    p: 'verb',
    m: 'cắt giảm, hạn chế',
    ex: 'Strict regulations aim at curtailing industrial emissions before 2030.',
    src: 'Đề 02'
}, {
    w: 'stringent',
    p: 'adj',
    m: 'nghiêm ngặt, chặt chẽ',
    ex: 'Packaging brands face stringent regulatory mandates.',
    src: 'Đề 02'
}];

/* ===== BÍ KÍP NGỮ PHÁP ===== */
const GRAMMAR = [{
    t: 'Quá khứ đơn – Quá khứ tiếp diễn (When / While)',
    c: 'purple',
    f: ['While + S + was/were V-ing, S + V-ed', 'When + S + V-ed, S + was/were V-ing'],
    n: ['Hành động đang diễn ra (dài) → quá khứ tiếp diễn; hành động xen vào (ngắn) → quá khứ đơn.', '"While" đi với hành động đang diễn ra: nhìn thấy While là nghĩ ngay đến was/were V-ing.'],
    ex: ['While Linh was researching emerging career trends online last week, she stumbled upon fascinating opportunities. (Đề 01 – câu 7)', 'While environmental scientists were conducting experiments on solar panels last year, they discovered a groundbreaking method. (Đề 02 – câu 7)'],
    trap: 'Có "last week/last year" vẫn dùng QKTD sau While. Đừng chọn quá khứ đơn chỉ vì thấy mốc thời gian!'
}, {
    t: 'Rút gọn mệnh đề quan hệ (V-ing / V-ed)',
    c: 'mint',
    f: ['Chủ động: N + V-ing (which/who + V → V-ing)', 'Bị động: N + V-ed / V3 (which/who + be + V3 → V3)', 'Mệnh đề kết quả: ..., V-ing (= which results/enables...)'],
    n: ['Bỏ đại từ quan hệ + trợ động từ be, giữ động từ chính.', 'Nhìn danh từ phía trước: tự làm hành động → V-ing; bị tác động → V-ed.'],
    ex: ['student-led projects producing... (Đề 01 – câu 4)', 'Machine learning algorithms, enabling companies to optimize workflow efficiency... (Đề 01 – câu 19)', 'Young adults leave their rural hometowns, driven by the pursuit of higher wages. (Đề 02 – câu 18)', '...cities to expand at an unprecedented rate, resulting in severe congestion. (Đề 02 – câu 19)'],
    trap: 'Không dùng "which + V-ing" và không dùng "and" thừa khi đã rút gọn. Which phải đi với động từ chia: which enables / which have been developed.'
}, {
    t: 'Thức giả định (Subjunctive)',
    c: 'coral',
    f: ['S + advise / advocate / suggest / recommend / insist... + that + S + (should) + V-bare', 'Bị động: that + S + (should) + be + V3'],
    n: ['Động từ sau "that" luôn ở dạng nguyên mẫu, không chia theo chủ ngữ, không chia thì.', 'Gặp advise / advocate / demand / require / urge + that → khóa đáp án "be" hoặc V-bare.'],
    ex: ['Experts strongly advise that a job applicant\'s CV be tailored to highlight problem-solving. (Đề 01 – câu 9)', 'Policy experts strongly advocate that government subsidies be allocated to clean technology projects. (Đề 02 – câu 9)'],
    trap: 'Chủ ngữ số ít (CV, subsidies...) vẫn KHÔNG dùng "is/are" sau that.'
}, {
    t: 'So sánh kép (Double comparatives)',
    c: 'lemon',
    f: ['The + so sánh hơn + S + V, the + so sánh hơn + S + V (Càng... càng...)'],
    n: ['Cả hai vế đều bắt đầu bằng "The + comparative".', 'Tính từ/trạng từ dài: the more + adj/adv; ngắn: the + adj-er.'],
    ex: ['The more flexible you are in upgrading your skill set, the greater your chances of advancement become. (Đề 01 – câu 10)', 'The more efficiently we utilize renewable energy, the less dependent our economy becomes on fossil fuels. (Đề 02 – câu 10)'],
    trap: 'Không chọn "More and more" (so sánh tăng tiến) hay "The most" khi vế sau là "the + so sánh hơn".'
}, {
    t: 'Mệnh đề chỉ mục đích (so that / in order to / with a view to)',
    c: 'purple',
    f: ['so that + S + can/could/will + V-bare', 'in order to / so as to + V-bare', 'with a view to + V-ing'],
    n: ['"so that" cần cả một mệnh đề (S + can + V), không đi với V-ing.', '"with a view to" có "to" là giới từ → theo sau là V-ing.'],
    ex: ['Update curricula so that students can acquire relevant digital skills. (Đề 01 – câu 21)', 'Regulations with a view to curtailing industrial emissions. (Đề 02 – câu 11)', 'Invest in rural healthcare and education so that rural areas can offer comparable economic opportunities. (Đề 02 – câu 21)'],
    trap: '"in order to students acquiring..." sai vì sau in order to phải là V-bare, không có chủ ngữ.'
}, {
    t: 'Đảo ngữ (Inversion) với Only when / Not only',
    c: 'coral',
    f: ['Only when + S + V, trợ động từ + S + V', 'Not only + trợ động từ + S + V + but also...'],
    n: ['Khi cụm phủ định/hạn định (Only when, Not only, Never, Hardly...) đứng đầu câu → đảo trợ động từ lên trước chủ ngữ ở mệnh đề chính.', 'Mệnh đề sau Only when vẫn giữ trật tự bình thường.'],
    ex: ['Only when economic growth is distributed equitably across urban and rural zones will a sustainable balance be achieved. (Đề 02 – câu 22)', 'Not only does automation replace routine jobs, but it also creates new roles. (ví dụ thêm)'],
    trap: 'Chọn phương án có "will + S + be + V3" ngay sau mệnh đề Only when.'
}, {
    t: 'Collocation & Cụm giới từ hay gặp',
    c: 'mint',
    f: ['have an impact ON · pave the way FOR · take part IN · play a role IN', 'in line with · with a view to · in terms of · on account of'],
    n: ['Học cả cụm, đừng học từng từ lẻ.', 'Đọc kỹ giới từ đi kèm danh từ/động từ chính để loại nhanh đáp án.'],
    ex: ['have a profound impact ON our local ecosystem (Đề 01 – câu 1)', 'take part IN our annual Cultural Exchange Fair (Đề 02 – câu 1)', 'a pivotal role IN building an inclusive community (Đề 02 – câu 6)'],
    trap: 'Cùng nghĩa "ảnh hưởng đến" nhưng impact đi với ON, còn effect cũng ON, không dùng IN/AT.'
}, {
    t: 'Từ loại (Word form) & Sắp xếp đoạn văn',
    c: 'lemon',
    f: ['Sau động từ / giới từ / tính từ sở hữu → cần danh từ', 'Đoạn văn: Câu chủ đề → Nguyên nhân → Hệ quả → However (mặt trái) → Giải pháp'],
    n: ['Từ nối: Consequently / As a result (kết quả), However / Nevertheless (đối lập), For instance (ví dụ), Ultimately (kết luận).', 'Đại từ chỉ định "This population influx", "these challenges" luôn trỏ ngược về câu trước.'],
    ex: ['promote sustainability (n) (Đề 01 – câu 3)', 'foster mutual appreciation (n) (Đề 02 – câu 3)', 'd – a – e – b – c: Urbanisation → Consequently → This population influx → However → To resolve these challenges (Đề 01 – câu 15)'],
    trap: 'Tìm câu mở đầu (câu có tính khái quát, không có từ nối) và câu kết (giải pháp / Ultimately) trước.'
}];

/* ===== Lời động viên kiểu cô Sofia ===== */
const CHEER_OK = ['Đỉnh nóc kịch trần!', 'Chuẩn bài không cần chỉnh!', 'Quá đỉnh, cô Sofia tự hào!', 'Xử gọn trong một nốt nhạc!', 'Out trình câu này luôn!'];
const CHEER_NO = ['Suýt trúng rồi, check lại bẫy ngữ pháp cùng cô Sofia nhé!', 'Ui, dính bẫy rồi! Đọc lời giải của cô Sofia rồi mình lấy lại nha.', 'Chưa tới nhưng gần lắm, câu này đã vào Sổ tay lỗi sai để mình cày lại!'];
const QR_IMG = 'assets/qr-tiktok.png';
const HOCMAI_LOGO = 'assets/hocmai-logo.png';
