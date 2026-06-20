const DB = {
    vocab: {
        "1": [
            { id: 1, word: "exploit", synonyms: "utilize, make use of, take advantage of", meaning: "v. (부당하게) 이용하다", part: "v.", example: "Ancient empires often sought to exploit new trade routes to enrich their treasuries.", exampleKo: "고대 제국들은 종종 국고를 풍요롭게 만들기 위해 새로운 무역 경로를 이용하고자 했다." },
            { id: 2, word: "contrary", synonyms: "opposite, converse", meaning: "adj. 반대의, 반대되는", part: "adj.", example: "Contrary to expectations, the archaeological dig yielded no trace of early human tools.", exampleKo: "예상과는 반대로, 그 고고학 발굴 작업은 초기 인류의 도구 흔적을 전혀 발견하지 못했다." },
            { id: 3, word: "succinct", synonyms: "concise, brief, terse", meaning: "adj. 간결한", part: "adj.", example: "A succinct summary of the ecosystem's energy levels was provided in the report.", exampleKo: "그 보고서에는 생태계 에너지 준위에 대한 간결한 요약이 실려 있었다." },
            { id: 4, word: "allege", synonyms: "assert, claim, affirm, declare", meaning: "v. 주장하다, 우기다", part: "v.", example: "Some historians allege that early settlers interacted closely with native tribes.", exampleKo: "일부 역사학자들은 초기 정착민들이 현지 부족들과 긴밀히 소통했다고 주장한다." },
            { id: 5, word: "vogue", synonyms: "mode, fashion, style", meaning: "n. 유행", part: "n.", example: "Megalithic structures of massive stone circles were in vogue across Neolithic Europe.", exampleKo: "거대 석조 고리 형태의 거석 구조물이 신석기 시대 유럽 전역에서 크게 유행했다." },
            { id: 6, word: "hinder", synonyms: "stunt, hamper, interfere with, impede", meaning: "v. 방해하다", part: "v.", example: "Heavy volcanic ash could seriously hinder photosynthesis in local plant species.", exampleKo: "짙은 화산재는 현지 식물 종들의 광합성을 심각하게 방해할 수 있다." },
            { id: 7, word: "meditate", synonyms: "think deeply, ponder, contemplate, reflect", meaning: "v. 숙고하다", part: "v.", example: "Philosophers in ancient societies would often meditate on the cyclical nature of seasons.", exampleKo: "고대 사회의 철학자들은 종종 계절의 순환적인 성격에 대해 숙고하곤 했다." },
            { id: 8, word: "pristine", synonyms: "unspoiled, innocent, natural", meaning: "adj. 오염되지 않은", part: "adj.", example: "Many Pacific islands preserved pristine habitats until foreign explorers arrived in the 1700s.", exampleKo: "많은 태평양 섬들은 1700년대 외국 탐험가들이 도착하기 전까지 오염되지 않은 서식지를 보존하고 있었다." },
            { id: 9, word: "immunity", synonyms: "exemption, impunity", meaning: "n. 면제", part: "n.", example: "Certain colonial laws granted traders partial immunity from paying local taxes.", exampleKo: "특정 식민지 법률들은 무역상들에게 현지 세금 납부로부터의 일부 면제 혜택을 부여했다." },
            { id: 10, word: "token", synonyms: "symbol, mark, sign", meaning: "n. 상징, 표시", part: "n.", example: "The exchange of carved artifacts served as a token of peace between rival chiefdoms.", exampleKo: "조각된 공예품을 교환하는 것은 경쟁 추장국 간 평화의 상징 역할을 했다." },
            { id: 11, word: "on hand", synonyms: "available, accessible, handy", meaning: "phr. 사용 가능한", part: "phr.", example: "Emergency grain supplies were kept on hand in case of a sudden agricultural collapse.", exampleKo: "갑작스러운 농업 붕괴에 대비하여 비상 곡물 보급품이 사용 가능한 상태로 보관되었다." },
            { id: 12, word: "subdued", synonyms: "reduced", meaning: "adj. 가라앉은, 약해진", part: "adj.", example: "The light in the cave remained subdued due to the thick foliage blocking the opening.", exampleKo: "동굴 입구를 막고 있는 우거진 나뭇잎 때문에 동굴 안의 빛은 가라앉은(어두운) 상태를 유지했다." },
            { id: 13, word: "ware", synonyms: "product", meaning: "n. 제품", part: "n.", example: "Local merchants sold unique ceramic ware manufactured in adjacent coastal villages.", exampleKo: "현지 상인들은 인접한 해안가 마을에서 제작된 독특한 도자기 제품을 판매했다." },
            { id: 14, word: "enigmatic", synonyms: "puzzling, mysterious, cryptic, perplexing", meaning: "adj. 알기 어려운", part: "adj.", example: "The enigmatic carved symbols on the monolith continue to baffle modern researchers.", exampleKo: "그 돌기둥에 새겨진 알기 어려운 조각 기호들은 현대 연구원들을 계속 당황하게 만든다." },
            { id: 15, word: "tendency", synonyms: "trend, inclination, proneness", meaning: "n. 경향, 성향", part: "n.", example: "Migratory birds in this region show a strong tendency to return to the same nesting site.", exampleKo: "이 지역의 철새들은 동일한 둥지 장소로 돌아가려는 강한 경향을 보인다." },
            { id: 16, word: "aggravate", synonyms: "worsen, exacerbate", meaning: "v. 악화시키다", part: "v.", example: "Prolonged droughts can severely aggravate soil erosion in dry grassland ecosystems.", exampleKo: "장기화된 가뭄은 건조한 초원 생태계의 토양 침식을 심각하게 악화시킬 수 있다." },
            { id: 17, word: "deposit", synonyms: "lay, place, save, store", meaning: "v. 두다, 비축하다", part: "v.", example: "Glaciers slowly deposit silt and gravel along the valley floors as they melt.", exampleKo: "빙하는 녹으면서 계곡 바닥을 따라 실트와 자갈을 천천히 쌓아 둔다(비축한다)." },
            { id: 18, word: "transition", synonyms: "change, alteration, shift", meaning: "n. 변화", part: "n.", example: "The transition from hunter-gatherer societies to agricultural ones was a slow process.", exampleKo: "수렵 채집 사회에서 농경 사회로의 변화는 점진적인 과정이었다." },
            { id: 19, word: "clumsy", synonyms: "awkward, unskillful, maladroit", meaning: "adj. 서투른", part: "adj.", example: "Young bears are clumsy when attempting to catch fish from the fast-flowing stream.", exampleKo: "어린 곰들은 흐름이 빠른 개울에서 물고기를 잡으려 할 때 서투른 모습을 보인다." },
            { id: 20, word: "available", synonyms: "accessible, obtainable, usable", meaning: "adj. 사용할 수 있는, 이용할 수 있는", part: "adj.", example: "High-yield seeds became widely available following the green revolution.", exampleKo: "녹색 혁명 이후 다수확 품종 씨앗들이 널리 이용할 수 있게 되었다." }
        ],
        "3": [
            { id: 1, word: "diminish", synonyms: "lessen, decrease, reduce, abate, shrink", meaning: "v. 줄다", part: "v.", example: "The availability of natural resources began to diminish as the population grew rapidly.", exampleKo: "인구가 급격히 증가함에 따라 천연 자원의 가용성이 줄어들기 시작했다." },
            { id: 2, word: "remainder", synonyms: "residue, remnant, rest", meaning: "n. 나머지", part: "n.", example: "The archaeologists spent the remainder of the season excavating the temple's outer wall.", exampleKo: "고고학자들은 그 시즌의 나머지를 사원의 외벽을 발굴하는 데 보냈다." },
            { id: 3, word: "simulate", synonyms: "imitate, copy, pretend, feign", meaning: "v. 흉내내다, 가장하다", part: "v.", example: "Computers can be used to simulate the complex conditions of a deep-sea ecosystem.", exampleKo: "컴퓨터는 심해 생태계의 복잡한 조건을 시뮬레이션하는 데 사용될 수 있다." },
            { id: 4, word: "research", synonyms: "investigate, study, examine", meaning: "v. 조사하다", part: "v.", example: "Modern scientists continue to research the impact of climate change on polar ice caps.", exampleKo: "현대 과학자들은 기후 변화가 극지방 빙하에 미치는 영향을 계속해서 조사하고 있다." },
            { id: 5, word: "tumult", synonyms: "chaos, disturbance, turbulence", meaning: "n. 혼란, 소란", part: "n.", example: "The fall of the empire was followed by a period of political tumult and social instability.", exampleKo: "제국의 몰락 이후 정치적 혼란과 사회적 불안정의 시기가 뒤따랐다." },
            { id: 6, word: "vivid", synonyms: "bright, brilliant, graphic, pictorial", meaning: "adj. 선명한, 생생한", part: "adj.", example: "The cave paintings provide a vivid depiction of the animals that lived thousands of years ago.", exampleKo: "동굴 벽화는 수천 년 전에 살았던 동물들을 생생하게 묘사하고 있다." },
            { id: 7, word: "replenish", synonyms: "refill, restore, renew", meaning: "v. 보충하다", part: "v.", example: "Farmers often rotate crops to replenish the nutrients in the soil naturally.", exampleKo: "농부들은 토양의 영양분을 자연적으로 보충하기 위해 종종 작물을 윤작한다." },
            { id: 8, word: "unqualified", synonyms: "complete, absolute, utter, thorough", meaning: "adj. 절대적인, 완전무결한", part: "adj.", example: "The discovery of the ancient scroll was met with unqualified praise from the academic community.", exampleKo: "고대 두루마리의 발견은 학계의 절대적인 찬사를 받았다." },
            { id: 9, word: "refined", synonyms: "purified, clarified, distilled", meaning: "adj. 정제된", part: "adj.", example: "The artisans developed a refined technique for glazing ceramic pottery during the Tang dynasty.", exampleKo: "장인들은 당나라 시대에 도자기에 유약을 바르는 정제된 기술을 개발했다." },
            { id: 10, word: "display", synonyms: "show, exhibit", meaning: "v. 보여 주다", part: "v.", example: "The museum decided to display the newly discovered artifacts in a special exhibition hall.", exampleKo: "박물관은 새로 발견된 유물들을 특별 전시실에 전시하기로 결정했다." },
            { id: 11, word: "trend", synonyms: "tendency, direction, inclination", meaning: "n. 경향", part: "n.", example: "There is a growing trend among urban residents to create rooftop gardens.", exampleKo: "도시 거주자들 사이에서 옥상 정원을 만드는 경향이 커지고 있다." },
            { id: 12, word: "fade", synonyms: "wane, wither, vanish, wilt", meaning: "v. 약해지다, 사라지다", part: "v.", example: "The colors of the ancient tapestry began to fade after centuries of exposure to light.", exampleKo: "고대 태피스트리의 색상은 수세기 동안 빛에 노출된 후 바래기 시작했다." },
            { id: 13, word: "terrain", synonyms: "land, territory, area", meaning: "n. 지역", part: "n.", example: "The rugged terrain of the mountain range made it difficult for early explorers to cross.", exampleKo: "산맥의 험난한 지형은 초기 탐험가들이 건너기 어렵게 만들었다." },
            { id: 14, word: "detach", synonyms: "separate, disconnect, disengage", meaning: "v. 분리하다", part: "v.", example: "It is important to detach the sensitive instruments before moving the research equipment.", exampleKo: "연구 장비를 옮기기 전에 민감한 기기들을 분리하는 것이 중요하다." },
            { id: 15, word: "crust", synonyms: "exterior, surface, outer layer", meaning: "n. 표면, 외피", part: "n.", example: "The Earth's crust is composed of several large tectonic plates that move slowly over time.", exampleKo: "지각은 시간이 지남에 따라 천천히 움직이는 여러 개의 거대한 판으로 구성되어 있다." },
            { id: 16, word: "implausible", synonyms: "unbelievable, improbable", meaning: "adj. 믿기지 않는, 그럴 듯하지 않은", part: "adj.", example: "Some critics argued that the theory of early transoceanic travel was highly implausible.", exampleKo: "일부 비평가들은 초기 대양 횡단 여행에 대한 이론이 매우 믿기지 않는다고 주장했다." },
            { id: 17, word: "exceedingly", synonyms: "extremely, excessively, surpassingly", meaning: "adv. 지나칠 정도로", part: "adv.", example: "The conditions in the desert can be exceedingly harsh during the summer months.", exampleKo: "사막의 조건은 여름철 동안 지나칠 정도로 가혹할 수 있다." },
            { id: 18, word: "vulgar", synonyms: "coarse, mean, rude, base", meaning: "adj. 저속한", part: "adj.", example: "In many ancient cultures, using vulgar language in public was strictly prohibited.", exampleKo: "많은 고대 문화에서 공공장소에서 저속한 언어를 사용하는 것은 엄격히 금지되었다." },
            { id: 19, word: "adjourn", synonyms: "suspend, postpone, delay", meaning: "v. 중단하다", part: "v.", example: "The committee decided to adjourn the meeting until the following Monday.", exampleKo: "위원회는 다음 주 월요일까지 회의를 중단하기로 결정했다." },
            { id: 20, word: "gleaming", synonyms: "shining, luminous, brilliant", meaning: "adj. 반짝이는, 빛나는", part: "adj.", example: "The archaeologist discovered a gleaming gold mask inside the hidden burial chamber.", exampleKo: "고도학자는 숨겨진 묘실 안에서 반짝이는 황금 마스크를 발견했다." }
        ],
        "6": [
            { id: 1, word: "astonish", synonyms: "surprise, astound, shock, startle", meaning: "v. 놀라게 하다", part: "v.", example: "The dolphin's ability to mirror complex behavioral sequences continues to astonish marine biologists.", exampleKo: "복잡한 행동 시퀀스를 모방하는 돌고래의 능력은 해양 생물학자들을 계속해서 놀라게 한다." },
            { id: 2, word: "deceitful", synonyms: "misleading, dishonest, deceptive", meaning: "adj. 허위의", part: "adj.", example: "Predators often utilize deceitful physical adaptations, such as camouflage, to trap prey.", exampleKo: "포식자들은 사냥감을 가두기 위해 위장 같은 허위의(기만적인) 신체적 적응을 자주 이용한다." },
            { id: 3, word: "unshakable", synonyms: "firm, steadfast, fixed, unwavering", meaning: "adj. 흔들리지 않는, 확고한", part: "adj.", example: "The community had an unshakable belief in the protective power of their megalithic monuments.", exampleKo: "그 공동체는 그들의 거석 기념물이 가진 보호력에 대해 흔들리지 않는 믿음을 품고 있었다." },
            { id: 4, word: "focal point", synonyms: "central area, focus", meaning: "phr. 중심(지)", part: "phr.", example: "The marketplace served as the main economic focal point for adjacent agrarian communities.", exampleKo: "그 시장은 인접한 농경 사회의 핵심적인 경제 중심지 역할을 했다." },
            { id: 5, word: "constantly", synonyms: "continually, continuously, always, perpetually", meaning: "adv. 지속적으로", part: "adv.", example: "Glacier flows are constantly reshaping the topography of cold mountainous regions.", exampleKo: "빙하의 흐름은 추운 산악 지대의 지형을 지속적으로 변화시키고 있다." },
            { id: 6, word: "uniform", synonyms: "consistent, even, invariable", meaning: "adj. 일관성 있는", part: "adj.", example: "The military camp maintained a uniform layout, regardless of the terrain it was built on.", exampleKo: "군사 캠프는 그것이 건설된 지형에 관계없이 일관성 있는 배치 형태를 유지했다." },
            { id: 7, word: "gather", synonyms: "collect, aggregate, assemble", meaning: "v. 모으다", part: "v.", example: "Nomadic tribes would gather at the base of the mountains during the dry season.", exampleKo: "유목 부족들은 건기 동안 산맥 밑자락에 모이곤 했다." },
            { id: 8, word: "surpass", synonyms: "exceed, outrun, excel, beat", meaning: "v. 능가하다", part: "v.", example: "Dolphins easily surpass most other mammals in tests of social mimicry.", exampleKo: "돌고래는 사회적 모방 테스트에서 다른 대부분의 포유류를 쉽게 능가한다." },
            { id: 9, word: "pigment", synonyms: "color, dye, tincture", meaning: "n. 색소", part: "n.", example: "Ancient cave artists extracted red pigment from iron oxide deposits in the soil.", exampleKo: "고대 동굴 예술가들은 토양의 산화철 매장층에서 붉은 색소를 추출했다." },
            { id: 10, word: "extant", synonyms: "existing, living, remaining, surviving", meaning: "adj. 현존하는", part: "adj.", example: "This manuscript is the only extant document describing the layout of the Roman camp.", exampleKo: "이 필사본은 로마 군영의 배치를 묘사하는 유일하게 현존하는 문서이다." },
            { id: 11, word: "simulated", synonyms: "artificial, imitated", meaning: "adj. 모조의, 가짜의", part: "adj.", example: "A simulated environment was created in the laboratory to monitor dolphin acoustic signals.", exampleKo: "돌고래의 음향 신호를 모니터링하기 위해 실험실에 모의 환경이 조성되었다." },
            { id: 12, word: "comprehensive", synonyms: "complete, extensive, far-reaching", meaning: "adj. 포괄적인", part: "adj.", example: "The scholars published a comprehensive study detailing Pacific island biogeography.", exampleKo: "학자들은 태평양 섬의 생물 지리학을 상세히 다루는 포괄적인 연구서를 발표했다." },
            { id: 13, word: "capitalize on", synonyms: "take advantage of", meaning: "phr. (좋은 기회, 사실)을 이용하다", part: "phr.", example: "The military aimed to capitalize on the dry weather to construct fortified walls.", exampleKo: "군은 요새화된 성벽을 건설하기 위해 건조한 날씨를 이용하고자 했다." },
            { id: 14, word: "conclusively", synonyms: "decisively, definitely, absolutely", meaning: "adv. 결정적으로, 확실히", part: "adv.", example: "The carbon dating results conclusively proved that the ruins were over 5,000 years old.", exampleKo: "탄소 연대 측정 결과는 해당 유적이 5,000년 이상 되었다는 것을 결정적으로 입증했다." },
            { id: 15, word: "relevant", synonyms: "applicable, pertinent, germane", meaning: "adj. 관련된, 적절한", part: "adj.", example: "Please provide only relevant archaeological data to support your hypothesis.", exampleKo: "당신의 가설을 뒷받침할 수 있는 관련 고고학 데이터만 제공해 주십시오." },
            { id: 16, word: "etch", synonyms: "cut, curve, engrave", meaning: "v. 식각하다, 새기다", part: "v.", example: "Early craftsmen used obsidian blades to etch delicate patterns onto pottery.", exampleKo: "초기 장인들은 흑요석 날을 사용하여 도자기에 섬세한 문양을 새겼다." },
            { id: 17, word: "ascribe", synonyms: "attribute, impute, refer", meaning: "v. ~의 탓으로 돌리다", part: "v.", example: "Many scientists ascribe the rapid decline of megafauna to early human hunting pressures.", exampleKo: "많은 과학자들은 대형 동물의 급격한 감소를 초기 인류의 사냥 압력 때문으로 돌린다." },
            { id: 18, word: "green hand", synonyms: "untrained worker", meaning: "phr. 미숙한 사람", part: "phr.", example: "The supervisor had to patiently train the green hand who joined the construction site.", exampleKo: "감독관은 건설 현장에 새로 합류한 미숙한 사람을 인내심 있게 교육해야 했다." },
            { id: 19, word: "costly", synonyms: "expensive, high-priced", meaning: "adj. 비싼", part: "adj.", example: "Importing building stones from distant quarries proved to be highly costly for the colony.", exampleKo: "먼 채석장에서 건축용 석재를 수입하는 것은 식민지에 매우 비용이 많이 드는(비싼) 일로 판명되었다." },
            { id: 20, word: "dormant", synonyms: "inactive, latent, stagnant, inert", meaning: "adj. 활동하지 않는", part: "adj.", example: "Seeds of desert plants can remain dormant in the parched soil for several decades.", exampleKo: "사막 식물의 씨앗들은 메마른 흙 속에서 수십 년간 휴면(활동하지 않는) 상태를 지속할 수 있다." }
        ],
        "8": [
            { id: 1, word: "unwittingly", synonyms: "unintentionally", meaning: "adv. 무의식 중에", part: "adv.", example: "The settlers unwittingly introduced foreign species that disrupted the local ecosystem.", exampleKo: "정착민들은 무의식 중에 현지 생태계를 교란시키는 외래종을 도입했다." },
            { id: 2, word: "crop up", synonyms: "appear, arise, come out, emerge", meaning: "phr. 나타나다", part: "phr.", example: "Small settlements began to crop up along the riverbanks as trade flourished.", exampleKo: "무역이 번창함에 따라 강변을 따라 작은 정착지들이 나타나기 시작했다." },
            { id: 3, word: "culminate", synonyms: "result, end", meaning: "v. ~로 끝나다", part: "v.", example: "The long-standing conflict between the two tribes eventually culminated in a peace treaty.", exampleKo: "두 부족 간의 오랜 갈등은 결국 평화 조약으로 끝났다." },
            { id: 4, word: "weaken", synonyms: "lessen, decrease, undermine, impair", meaning: "v. 약화시키다", part: "v.", example: "Prolonged exposure to saltwater can weaken the structural integrity of wooden ships.", exampleKo: "소금물에 장기간 노출되면 나무 배의 구조적 무결성이 약해질 수 있다." },
            { id: 5, word: "originate", synonyms: "be grown, spring, emanate, initiate", meaning: "v. 일어나다, 생기다", part: "v.", example: "Many of the world's major religions originate from the Middle East.", exampleKo: "세계 주요 종교의 많은 부분이 중동에서 시작되었다." },
            { id: 6, word: "complacency", synonyms: "satisfaction", meaning: "n. 만족", part: "n.", example: "The company's success led to a sense of complacency that allowed competitors to catch up.", exampleKo: "회사의 성공은 경쟁자들이 따라잡을 수 있게 하는 만족감(안주)으로 이어졌다." },
            { id: 7, word: "prove", synonyms: "verify, substantiate, confirm", meaning: "v. 입증하다", part: "v.", example: "New evidence from the excavation site helped to prove the existence of an earlier civilization.", exampleKo: "발굴 현장에서 나온 새로운 증거는 이전 문명의 존재를 입증하는 데 도움이 되었다." },
            { id: 8, word: "distribution", synonyms: "dispersion, apportionment, allocation, allotment", meaning: "n. 분배", part: "n.", example: "The distribution of resources was carefully managed to ensure the survival of the colony.", exampleKo: "식민지의 생존을 보장하기 위해 자원의 분배가 신중하게 관리되었다." },
            { id: 9, word: "wary", synonyms: "distrustful, cautious, heedful, alert", meaning: "adj. 조심(경계)하는", part: "adj.", example: "Animals in the wild are often wary of humans and will avoid contact if possible.", exampleKo: "야생 동물들은 종종 인간을 조심하며 가능하면 접촉을 피한다." },
            { id: 10, word: "rudimentary", synonyms: "basic, primitive, undeveloped, elementary", meaning: "adj. 기본적인, 기초적인", part: "adj.", example: "The early inhabitants used rudimentary tools made of stone and bone for hunting.", exampleKo: "초기 거주자들은 사냥을 위해 돌과 뼈로 만든 기본적인 도구를 사용했다." },
            { id: 11, word: "brittle", synonyms: "breakable", meaning: "adj. 부서지기 쉬운", part: "adj.", example: "Dry conditions can make the ancient papyrus scrolls extremely brittle and fragile.", exampleKo: "건조한 조건은 고대 파피루스 두루마리를 매우 부서지기 쉽고 취약하게 만들 수 있다." },
            { id: 12, word: "cherish", synonyms: "value, prize, treasure, esteem", meaning: "v. 소중히 여기다", part: "v.", example: "Indigenous people continue to cherish the traditions passed down by their ancestors.", exampleKo: "토착민들은 조상으로부터 전해 내려온 전통을 계속해서 소중히 여긴다." },
            { id: 13, word: "mankind", synonyms: "human", meaning: "n. 인류", part: "n.", example: "The invention of the printing press was a significant milestone in the history of mankind.", exampleKo: "인쇄기의 발명은 인류 역사에서 중요한 이정표였다." },
            { id: 14, word: "nature", synonyms: "tendency, characteristic, attribute, character", meaning: "n. 특징, 성향", part: "n.", example: "The complex nature of the ecosystem makes it difficult to predict the effects of human intervention.", exampleKo: "생태계의 복잡한 성격은 인간 개입의 효과를 예측하기 어렵게 만든다." },
            { id: 15, word: "shallow", synonyms: "not deep, shoal", meaning: "adj. 얕은", part: "adj.", example: "The shallow waters near the coast are home to a diverse range of marine life.", exampleKo: "해안 근처의 얕은 물에는 다양한 해양 생물이 서식하고 있다." },
            { id: 16, word: "mighty", synonyms: "powerful, potent, strong, forceful", meaning: "adj. 강력한", part: "adj.", example: "The mighty Roman Empire expanded its influence across much of Europe and North Africa.", exampleKo: "강력한 로마 제국은 유럽과 북아프리카의 많은 지역으로 영향력을 확장했다." },
            { id: 17, word: "satire", synonyms: "irony, sarcasm", meaning: "n. 풍자", part: "n.", example: "The author used satire to critique the social and political issues of the Victorian era.", exampleKo: "작가는 빅토리아 시대의 사회적, 정치적 문제를 비판하기 위해 풍자를 사용했다." },
            { id: 18, word: "fragment", synonyms: "piece, particle, part, portion", meaning: "n. 조각, 부분", part: "n.", example: "Researchers found a small fragment of pottery that provided clues about ancient trade routes.", exampleKo: "연구자들은 고대 무역로에 대한 단서를 제공하는 작은 도자기 조각을 발견했다." },
            { id: 19, word: "counter", synonyms: "oppose, retort", meaning: "v. 대항하다, 반박하다", part: "v.", example: "The government introduced new policies to counter the rising inflation rates.", exampleKo: "정부는 치솟는 인플레이션율에 대항하기 위해 새로운 정책을 도입했다." },
            { id: 20, word: "shield", synonyms: "protect, defend, safeguard, guard", meaning: "v. 보호하다", part: "v.", example: "The thick stone walls were designed to shield the fortress from enemy attacks.", exampleKo: "두꺼운 돌벽은 적의 공격으로부터 요새를 보호하기 위해 설계되었다." }
        ],
        "11": [
            { id: 1, word: "exorbitant", synonyms: "expensive, excessive, extravagant, immoderate", meaning: "adj. 과도한", part: "adj.", example: "The cost of transporting timber across the empire was exorbitant.", exampleKo: "제국 전역에 목재를 운반하는 수송 단가는 매우 과도했다." },
            { id: 2, word: "perishable", synonyms: "spoilable, likely to decay, likely to spoil", meaning: "adj. 상하기 쉬운", part: "adj.", example: "Without salt for preservation, fish and meat remained highly perishable goods.", exampleKo: "장기 보존 처리를 위한 염분이 없었기에 신선 생선과 육류는 쉽게 상하기 쉬운 상태에 놓여 있었다." },
            { id: 3, word: "recede", synonyms: "withdraw, retreat", meaning: "v. 물러나다", part: "v.", example: "As global temperatures rose, the ancient shoreline began to recede significantly.", exampleKo: "지구의 평균 온도가 점진적으로 상승하면서 고대의 해안선은 저 멀리 물러나기 시작했다." },
            { id: 4, word: "assert", synonyms: "claim, declare, maintain", meaning: "v. 주장하다", part: "v.", example: "The senator chose to assert his rights under the provincial constitution.", exampleKo: "상원의원은 지방 분권형 헌법에 보장된 자신의 권리를 강하게 주장하는 길을 택했다." },
            { id: 5, word: "literally", synonyms: "really, actually", meaning: "adv. 실제로", part: "adv.", example: "The heavy ash literally blocked the sun, plunging the island into darkness.", exampleKo: "하늘을 뒤덮은 무거운 분진은 실제로 태양빛을 차단하여 섬 전역을 완전한 암흑에 몰아넣었다." },
            { id: 6, word: "inquiry", synonyms: "scrutiny, examination, investigation", meaning: "n. 조사", part: "n.", example: "The council launched an official inquiry into the causes of the water contamination.", exampleKo: "시 의회는 치명적인 수질 오염의 숨겨진 원인들을 파헤치기 위해 공식적인 조사를 발동했다." },
            { id: 7, word: "heritage", synonyms: "tradition, inheritance, legacy", meaning: "n. 전통, 유산", part: "n.", example: "Oral stories form a crucial part of the cultural heritage of indigenous tribes.", exampleKo: "대를 이어 온 구전 동화들은 토착 부족들이 자랑하는 문화 유산의 가장 중요한 주춧돌이다." },
            { id: 8, word: "status", synonyms: "standing, prestige, position, rank", meaning: "n. 지위", part: "n.", example: "The chief of the tribe commanded high social status and respect.", exampleKo: "부족의 우두머리 추장은 공동체 내부에서 매우 절대적인 사회적 지위와 위상을 다스렸다." },
            { id: 9, word: "skilled", synonyms: "skillful, expert, adept", meaning: "adj. 숙련된", part: "adj.", example: "Only skilled metalworkers could craft the intricate bronze mirrors of that era.", exampleKo: "오직 숙련도가 풍부한 금속 기술자만이 그 당시에 사용된 복잡한 양식의 청동 거울을 제작해 낼 수 있었다." },
            { id: 10, word: "abstract", synonyms: "theoretical, notional", meaning: "adj. 추상적인, 이론적인", part: "adj.", example: "Philosophical concepts of justice in early civilizations were surprisingly abstract.", exampleKo: "초기 고대 인류 문명 단계에서 발전한 '정의'에 관한 철학적 개념들은 놀라울 정도로 추상적 형태를 보였다." },
            { id: 11, word: "void", synonyms: "unused, empty, ineffectual, vain", meaning: "adj. 쓸모 없는", part: "adj.", example: "The treaty became void after both nations failed to ratify the terms.", exampleKo: "양측 연합 국가가 규정된 세부 조건들을 비준하는 데 최종 실패하면서 조약은 무효(쓸모없는 상태)가 되었다." },
            { id: 12, word: "locomotion", synonyms: "movement, motion", meaning: "n. 운동, 이동", part: "n.", example: "The dynamic locomotion of early bipedal hominids changed their skeletal structure.", exampleKo: "두 발로 걷는 이족보행 인류 조상들의 역동적인 운동 양식은 점차 골격 구조를 재설계했다." },
            { id: 13, word: "string", synonyms: "series, chain", meaning: "n. 일련, 연속", part: "n.", example: "A string of natural disasters led to the ultimate collapse of the Bronze Age empire.", exampleKo: "예고 없이 들이닥친 일련의 연쇄 자연재해들은 강력했던 청동기 제국을 파멸로 이끌었다." },
            { id: 14, word: "output", synonyms: "production", meaning: "n. 결과물", part: "n.", example: "Improved irrigation systems dramatically increased agricultural output.", exampleKo: "개선된 대형 관개 기술의 보급은 단위 경작지당 생산 농작물 결과물을 큰 폭으로 도약시켰다." },
            { id: 15, word: "pass through", synonyms: "penetrate", meaning: "phr. 꿰뚫다", part: "phr.", example: "Rays of light pass through the small opening of the temple dome during solstices.", exampleKo: "특정 절기 아침에 영롱한 태양 광선이 신전 지붕 중심부의 좁은 틈새를 정통으로 꿰뚫어 지나간다." },
            { id: 16, word: "evident", synonyms: "obvious, apparent, manifest", meaning: "adj. 분명한", part: "adj.", example: "The influence of Greek architecture is highly evident in Roman temples.", exampleKo: "그리스 건축 양식이 남긴 독창적 흔적들은 로마 시대 사원 구조에서 매우 분명하게 도출된다." },
            { id: 17, word: "forestall", synonyms: "prevent, hinder", meaning: "v. 미리 막다, 미리 손쓰다", part: "v.", example: "The rulers signed a peace pact to forestall an impending military invasion.", exampleKo: "인접 연맹 통치자들은 눈앞에 드리운 외세의 군사 침공 위기를 선제적으로 막기 위해 조약을 맺었다." },
            { id: 18, word: "leading", synonyms: "dominant, chief, foremost, primary", meaning: "adj. 우세한, 주된", part: "adj.", example: "He is recognized as one of the leading scientists in the field of paleoclimatology.", exampleKo: "그는 고기후 분석 학계에서 가장 주도적이고 선구적인 핵심 연구원으로 명성을 얻었다." },
            { id: 19, word: "betray", synonyms: "be disloyal to, be a traitor to", meaning: "v. 배신하다", part: "v.", example: "A confidential informant decided to betray the rebellion's secret plans to the king.", exampleKo: "부역 내부에 침투해 있던 비밀 정보원은 반란군의 기밀 도모 계획을 국왕 측에 누설(배신)하기로 밀약했다." },
            { id: 20, word: "bustling", synonyms: "busy, active, energetic", meaning: "adj. 부산한", part: "adj.", example: "The port was a bustling trade hub connected to multiple overseas routes.", exampleKo: "무역 항구는 세계 전역의 여러 해상 교역망과 연결되어 밤낮으로 항상 부산한 활기를 띠었다." }
        ],
        "13": [
            { id: 1, word: "loathe", synonyms: "abhor, abominate, detest, hate", meaning: "v. 혐오하다", part: "v.", example: "Some people loathe the extreme heat and humidity of tropical climates.", exampleKo: "어떤 사람들은 열대 기후의 극심한 열기와 습도를 혐오한다." },
            { id: 2, word: "frighten", synonyms: "scare, terrify, alarm", meaning: "v. 두렵게 하다", part: "v.", example: "Sudden changes in the environment can frighten animals and cause them to flee.", exampleKo: "환경의 갑작스러운 변화는 동물을 두렵게 하고 도망가게 만들 수 있다." },
            { id: 3, word: "context", synonyms: "setting", meaning: "n. 배경", part: "n.", example: "It is important to understand the historical context in which the document was written.", exampleKo: "그 문서가 작성된 역사적 배경을 이해하는 것이 중요하다." },
            { id: 4, word: "postulate", synonyms: "propose, claim, necessitate, call for", meaning: "v. 요구하다", part: "v.", example: "Scientists postulate that life on Earth may have originated in deep-sea hydrothermal vents.", exampleKo: "과학자들은 지구상의 생명이 심해 열수구에서 시작되었을 것이라고 요구(가정)한다." },
            { id: 5, word: "demise", synonyms: "end, fall, death, decease", meaning: "n. 멸망, 서거", part: "n.", example: "The demise of the dinosaur population is often attributed to a massive asteroid impact.", exampleKo: "공룡 개체군의 멸망은 종종 거대한 소행성 충돌 덕분으로 여겨진다." },
            { id: 6, word: "collaboration", synonyms: "cooperation, teamwork, alliance, association", meaning: "n. 협동", part: "n.", example: "The project was a successful collaboration between several international research institutions.", exampleKo: "그 프로젝트는 여러 국제 연구 기관 간의 성공적인 협동이었다." },
            { id: 7, word: "dispensable", synonyms: "unnecessary, needless, nonessential", meaning: "adj. 없어도 되는", part: "adj.", example: "In a lean economy, luxury goods are often considered dispensable by many consumers.", exampleKo: "침체된 경제에서 명품은 종종 많은 소비자들에게 없어도 되는 것으로 간주된다." },
            { id: 8, word: "flaw", synonyms: "defect, blemish, fault", meaning: "n. 결점", part: "n.", example: "A minor flaw in the bridge's design led to structural problems over time.", exampleKo: "교량 설계의 작은 결점은 시간이 지남에 따라 구조적 문제로 이어졌다." },
            { id: 9, word: "contemplate", synonyms: "consider, ponder, brood, dwell on", meaning: "v. 심사숙고하다", part: "v.", example: "Philosophers often contemplate the meaning of life and the nature of reality.", exampleKo: "철학자들은 종종 삶의 의미와 현실의 성격에 대해 심사숙고한다." },
            { id: 10, word: "stubborn", synonyms: "obstinate, dogged, rigid, persistent, headstrong", meaning: "adj. 완고한, 완강한", part: "adj.", example: "The stubborn resistance of the defenders prevented the city from being captured.", exampleKo: "방어자들의 완고한 저항은 도시가 점령되는 것을 막았다." },
            { id: 11, word: "compensate", synonyms: "atone, recompense; offset, counterbalance", meaning: "v. 보상하다; 상쇄하다", part: "v.", example: "The company offered to compensate the victims of the accident for their medical expenses.", exampleKo: "회사는 사고 피해자들의 의료비를 보상하겠다고 제안했다." },
            { id: 12, word: "ruin", synonyms: "devastate, destroy, wreck", meaning: "v. 파괴하다", part: "v.", example: "Heavy rainfall and flooding can ruin the crops and cause significant economic loss.", exampleKo: "폭우와 홍수는 농작물을 파괴하고 상당한 경제적 손실을 초래할 수 있다." },
            { id: 13, word: "stroke", synonyms: "hit, striking, blow, beat", meaning: "n. 일격", part: "n.", example: "The artist's final stroke of the brush completed the masterpiece.", exampleKo: "예술가의 마지막 붓의 일격이 걸작을 완성했다." },
            { id: 14, word: "variant", synonyms: "variation, modification", meaning: "n. 변형", part: "n.", example: "Researchers identified a new variant of the virus that was more contagious than previous ones.", exampleKo: "연구자들은 이전 것보다 더 전염성이 강한 바이러스의 새로운 변형을 확인했다." },
            { id: 15, word: "for the sake of", synonyms: "for the purpose of", meaning: "phr. ~를 위하여", part: "phr.", example: "The explorer risked his life for the sake of scientific discovery.", exampleKo: "탐험가는 과학적 발견을 위하여 자신의 목숨을 걸었다." },
            { id: 16, word: "attributed to", synonyms: "explained by", meaning: "phr. ~에서 기인한", part: "phr.", example: "The sudden increase in temperature was attributed to a shift in ocean currents.", exampleKo: "갑작스러운 기온 상승은 해류의 변화에서 기인한 것으로 여겨졌다." },
            { id: 17, word: "lay off", synonyms: "fire, discharge, dismiss", meaning: "phr. 해고하다", part: "phr.", example: "During the economic downturn, the factory was forced to lay off hundreds of workers.", exampleKo: "경제 침체기 동안 그 공장은 수백 명의 직원을 일시적으로 해고해야 했다." },
            { id: 18, word: "flair", synonyms: "talent, aptitude, knack", meaning: "n. 재주, 재능", part: "n.", example: "The young musician showed a natural flair for composing complex melodies.", exampleKo: "젊은 음악가는 복잡한 멜로디를 작곡하는 데 타고난 재주를 보여주었다." },
            { id: 19, word: "loom", synonyms: "emerge, appear, take shape", meaning: "v. 나타나다", part: "v.", example: "A large shadow began to loom over the valley as the sun set behind the mountains.", exampleKo: "태양이 산 뒤로 지면서 거대한 그림자가 계곡 위로 어렴풋이 나타나기 시작했다." },
            { id: 20, word: "visionary", synonyms: "fanciful, imaginary, illusory", meaning: "adj. 환상의", part: "adj.", example: "The architect was known for his visionary designs that incorporated sustainable materials.", exampleKo: "그 건축가는 지속 가능한 재료를 통합한 환상적인(선구적인) 디자인으로 유명했다." }
        ],
        "16": [
            { id: 1, word: "enrich", synonyms: "enhance, improve, better, upgrade", meaning: "v. (질·가치 등을) 높이다", part: "v.", example: "The integration of cultural diversity helped to enrich the community's artistic output.", exampleKo: "다양한 문화 공동체적 유산들의 결합은 전체 예술 생태계 창작 가치의 질을 풍부하게 끌어올렸다." },
            { id: 2, word: "essential", synonyms: "vital, prerequisite, fundamental, indispensable", meaning: "adj. 필수적인", part: "adj.", example: "Access to fresh water sources is essential for establishing any permanent settlement.", exampleKo: "생명과 직결된 깨끗한 오아시스 수자원 확보는 영구적인 문명 기지를 건립하는 가장 필수적인 선결 조건이다." },
            { id: 3, word: "spacious", synonyms: "roomy, ample, capacious, extensive", meaning: "adj. 넓은", part: "adj.", example: "The palace contained several spacious halls designed for imperial banquets.", exampleKo: "황실 중심 전각은 외국 사절단을 성대하게 예우하기 위한 아주 넓은 규모의 연회장들을 확보하고 있었다." },
            { id: 4, word: "relieve", synonyms: "reduce, ease, alleviate, assuage", meaning: "v. 경감하다", part: "v.", example: "A complex network of drainage canals was built to relieve flooding in lowlands.", exampleKo: "저지대 전역에 발생한 고질적 수해 피해를 경감(완화)하기 위해 연쇄 격자형 배수 운하 시스템이 건설되었다." },
            { id: 5, word: "overtax", synonyms: "burden heavily", meaning: "v. 지나치게 과세하다", part: "v.", example: "The king's decision to overtax local farmers led to a widespread agrarian revolt.", exampleKo: "지방 농가들에 대해 지나치게 무거운 세금을 부과(과세)하기로 한 국왕의 독단은 대규모 농민 혁명의 횃불을 댕겼다." },
            { id: 6, word: "equivocally", synonyms: "ambiguously", meaning: "adv. 애매하게", part: "adv.", example: "The oracle spoke equivocally, leaving the general unsure of whether to attack.", exampleKo: "신전에서 내려진 예언은 매우 애매하게 전달되어, 원정 대장군이 즉각적인 공세를 취해야 할지 판단을 유예하게 만들었다." },
            { id: 7, word: "steadfast", synonyms: "unwavering, firm, resolute, resolved, decided", meaning: "adj. 확고한", part: "adj.", example: "Despite multiple setbacks, the researchers remained steadfast in their efforts.", exampleKo: "연이은 데이터 수집 실패와 좌절에도 불구하고, 소속 연구 인력들은 끝내 확고한 신념과 고집을 잃지 않았다." },
            { id: 8, word: "recast", synonyms: "transform", meaning: "v. 고쳐 만들다", part: "v.", example: "The artist decided to recast the bronze statue to reflect a more classical design.", exampleKo: "조각가는 더 고전적인 디테일을 구현하고자 주물 청동상의 구성을 완전히 고쳐 제작하기로 결단했다." },
            { id: 9, word: "incise", synonyms: "carve, cut, engrave", meaning: "v. 새기다", part: "v.", example: "Scribes would use a sharp stylus to incise cuneiform symbols into wet clay tablets.", exampleKo: "고대 필경사들은 아직 마르지 않은 젖은 점토판에 설형 문자 기호들을 정교하게 조각해(새겨) 넣었다." },
            { id: 10, word: "incessantly", synonyms: "constantly, continuously", meaning: "adv. 끊임없이", part: "adv.", example: "Winds blew incessantly across the high altitude plateau, hindering plant growth.", exampleKo: "고도가 높은 황량한 황무지 고원 지대에는 매서운 모래바람이 사계절 내내 끊임없이 몰아쳤다." },
            { id: 11, word: "affluent", synonyms: "wealthy, plentiful, opulent, abundant", meaning: "adj. 부유한, 풍족한", part: "adj.", example: "The discovery of silver deposits turned the remote village into an affluent town.", exampleKo: "개척지 산맥 골짜기에서 거대 은광이 발굴되면서, 초라한 접경 마일은 부유하고 풍족한 도시로 거듭났다." },
            { id: 12, word: "lucid", synonyms: "clear, obvious, distinct", meaning: "adj. 명료한, 명쾌한", part: "adj.", example: "Her writing was praised for its lucid explanations of highly complex physical laws.", exampleKo: "그녀가 저술한 물리학 논문은 복잡한 양자론의 원리들을 매우 명료하게 설명해 냈다는 점에서 학계의 열렬한 찬사를 이끌어냈다." },
            { id: 13, word: "a great deal", synonyms: "a lot, in abundance", meaning: "phr. 많음, 많이", part: "phr.", example: "Early trade records tell us a great deal about the region's ancient economic network.", exampleKo: "양질로 보존되어 온 고대 무역 장부들은 우리에게 그 당시 상거래 경제망에 대한 많은 정보를 제공해 준다." },
            { id: 14, word: "embarrass", synonyms: "abash, discountenance", meaning: "v. 무안케 하다", part: "v.", example: "The lack of logistical planning during the inspection began to embarrass the general.", exampleKo: "사열 진행 도중 드러난 준비 태세의 치명적인 설계 결함은 총사령관을 크게 무안하게(당황스럽게) 만들었다." },
            { id: 15, word: "hearten", synonyms: "encourage, inspire, cheer", meaning: "v. 격려하다", part: "v.", example: "Good news from the southern front served to hearten the exhausted defenders.", exampleKo: "격전지인 남부 전선으로부터 당도한 극적인 전승 비보는 성곽을 수호하던 탈진한 방어군들을 크게 격려했다." },
            { id: 16, word: "dissimilar", synonyms: "different, heterogeneous, unlike", meaning: "adj. 다른", part: "adj.", example: "The pottery found at the two digs belonged to completely dissimilar cultural groups.", exampleKo: "상이한 두 유적지에서 발굴된 기하학 무늬 토기들은 완전히 다른 유형의 고대 문화권에 귀속되어 있었다." },
            { id: 17, word: "dense", synonyms: "thick, heavy", meaning: "adj. 짙은", part: "adj.", example: "A dense canopy of leaves blocked solar radiation from reaching the forest floor.", exampleKo: "정글 한가운데 빽빽하고 울창하게 형성된 나뭇잎 천장은 강렬한 태양빛이 지면에 도달하는 것조차 전면 가로막았다." },
            { id: 18, word: "bury", synonyms: "cover, hide, conceal", meaning: "v. 가리다", part: "v.", example: "Mudslides caused by torrential rains would completely bury local settlements.", exampleKo: "갑작스럽게 쏟아진 폭우로 기인한 산사태는 계곡 하부에 위치한 주거 구역들을 완전히 덮어(가려) 버렸다." },
            { id: 19, word: "principle", synonyms: "original method, precept, standard", meaning: "n. 원칙, 규범", part: "n.", example: "The legal codes were built upon the fundamental principle of equal protection.", exampleKo: "그 당시 제정된 고대 법전들은 평등한 구휼이라는 가장 기초적인 대원칙 하에 설계되었다." },
            { id: 20, word: "residue", synonyms: "remain, remnant, remainder, dreg", meaning: "n. 잔여", part: "n.", example: "A dark sticky residue was found at the bottom of the ancient ceramic jars.", exampleKo: "밀봉된 도자기 항아리 바닥면에서 수천 년 전 포도주 액이 남긴 어둡고 끈적끈적한 앙금 잔여물이 검출되었다." }
        ],
        "18": [
            { id: 1, word: "coordination", synonyms: "the harmonious functioning of parts", meaning: "n. 공동작용", part: "n.", example: "The successful launch of the satellite required precise coordination between multiple teams.", exampleKo: "위성의 성공적인 발사는 여러 팀 간의 정확한 공동작용을 필요로 했다." },
            { id: 2, word: "detrimental", synonyms: "harmful, damaging, prejudicial", meaning: "adj. 해로운", part: "adj.", example: "Smoking is known to have a detrimental effect on respiratory health.", exampleKo: "흡연은 호흡기 건강에 해로운 영향을 미치는 것으로 알려져 있다." },
            { id: 3, word: "brilliance", synonyms: "radiance, luminosity, brightness", meaning: "n. 광채", part: "n.", example: "The brilliance of the morning sun reflected off the surface of the calm lake.", exampleKo: "아침 해의 광채가 잔잔한 호수 표면에 반사되었다." },
            { id: 4, word: "outweigh", synonyms: "preponderate, outbalance, override, prevail over", meaning: "v. ~보다 뛰어나다", part: "v.", example: "The benefits of the new medical treatment clearly outweigh the potential risks.", exampleKo: "새로운 치료법의 이점은 잠재적인 위험보다 분명히 뛰어나다." },
            { id: 5, word: "manage", synonyms: "control, conduct, direct", meaning: "v. 관리하다", part: "v.", example: "It is challenging to manage a large project with participants from different countries.", exampleKo: "다른 국가에서 온 참가자들과 함께 큰 프로젝트를 관리하는 것은 도전적인 일이다." },
            { id: 6, word: "verge", synonyms: "brink, threshold", meaning: "n. 경계", part: "n.", example: "The species was on the verge of extinction before conservation efforts began.", exampleKo: "그 종은 보호 노력이 시작되기 전에 멸종의 경계에 처해 있었다." },
            { id: 7, word: "misleading", synonyms: "deceptive, deluding, confusing", meaning: "adj. 현혹시키는", part: "adj.", example: "The advertisement was criticized for providing misleading information about the product's features.", exampleKo: "그 광고는 제품의 특징에 대해 현혹시키는 정보를 제공했다는 비판을 받았다." },
            { id: 8, word: "readily", synonyms: "easily, effortlessly, willingly, without reluctance", meaning: "adj. 쉽게, 기꺼이", part: "adj.", example: "In the digital age, information is readily available to anyone with an internet connection.", exampleKo: "디지털 시대에 정보는 인터넷 연결이 있는 누구에게나 쉽게 이용 가능하다." },
            { id: 9, word: "disassemble", synonyms: "break apart, dismantle, take apart", meaning: "v. 분해하다", part: "v.", example: "The engineers had to disassemble the engine to identify the source of the noise.", exampleKo: "엔지니어들은 소음의 원인을 찾기 위해 엔진을 분해해야 했다." },
            { id: 10, word: "deter", synonyms: "preclude, prevent, ihibit, avert", meaning: "v. 막다, 방해하다", part: "v.", example: "The presence of security cameras can help to deter potential criminals from committing crimes.", exampleKo: "보안 카메라의 존재는 잠재적인 범죄자들이 범죄를 저지르는 것을 막는 데 도움이 될 수 있다." },
            { id: 11, word: "regardless of", synonyms: "in spite of", meaning: "phr. ~에 개의치 않고", part: "phr.", example: "The law applies to everyone, regardless of their social status or wealth.", exampleKo: "그 법은 사회적 지위나 부에 개의치 않고 모두에게 적용된다." },
            { id: 12, word: "seemingly", synonyms: "apparently", meaning: "adv. 보기에", part: "adv.", example: "The task was seemingly impossible, but the team managed to complete it on time.", exampleKo: "그 과제는 보기에 불가능해 보였지만, 팀은 제시간에 완료해냈다." },
            { id: 13, word: "replace", synonyms: "supersede, supplant, substitute", meaning: "v. 대체하다", part: "v.", example: "Modern machines have begun to replace manual labor in many manufacturing processes.", exampleKo: "현대적인 기계들이 많은 제조 공정에서 육체 노동을 대체하기 시작했다." },
            { id: 14, word: "slight", synonyms: "small, minor, trivial, trifling", meaning: "adj. 사소한", part: "adj.", example: "Even a slight change in the temperature can affect the growth of sensitive plants.", exampleKo: "온도의 아주 사소한 변화조차 민감한 식물의 성장에 영향을 미칠 수 있다." },
            { id: 15, word: "diverge", synonyms: "separate, deviate", meaning: "v. 갈라지다", part: "v.", example: "The two paths begin to diverge after the bridge, leading to different parts of the forest.", exampleKo: "다리 이후로 두 길이 갈라지기 시작하며 숲의 다른 부분으로 이어진다." },
            { id: 16, word: "supervise", synonyms: "direct, oversee, control, manage", meaning: "v. 감독하다", part: "v.", example: "The manager's job is to supervise the employees and ensure that work is done efficiently.", exampleKo: "관리자의 직업은 직원들을 감독하고 업무가 효율적으로 수행되도록 보장하는 것이다." },
            { id: 17, word: "terminal", synonyms: "final, last", meaning: "adj. 최종의", part: "adj.", example: "The disease reached its terminal stage, and no further treatment was possible.", exampleKo: "그 질병은 최종 단계에 도달했으며 더 이상의 치료는 불가능했다." },
            { id: 18, word: "agile", synonyms: "quick, nimble, light", meaning: "adj. 민첩한", part: "adj.", example: "The leopard is an agile predator that can climb trees with ease.", exampleKo: "표범은 나무를 쉽게 오를 수 있는 민첩한 포식자이다." },
            { id: 19, word: "consort", synonyms: "associate, fraternize", meaning: "v. 교제하다", part: "v.", example: "In ancient times, it was common for royalty to consort with members of other noble families.", exampleKo: "고대에는 왕실 사람들이 다른 귀족 가문의 구성원들과 교제하는 것이 흔했다." },
            { id: 20, word: "unsuitable", synonyms: "unfit, improper, unseemly, inappropriate", meaning: "adj. 부적당한", part: "adj.", example: "The climate in the polar regions is unsuitable for most types of agriculture.", exampleKo: "극지방의 기후는 대부분의 농업 유형에 부적당하다." }
        ],
        "21": [
            { id: 1, word: "genetic", synonyms: "hereditary, inborn, inheritable", meaning: "adj. 유전(학)적인", part: "adj.", example: "Certain physical traits are determined by genetic factors passed down from parents.", exampleKo: "특정 신체적 특징은 부모로부터 물려받은 유전적 요인에 의해 결정된다." },
            { id: 2, word: "rural", synonyms: "country, rustic, pastoral", meaning: "adj. 시골의", part: "adj.", example: "Many young people are leaving rural areas to search for jobs in metropolitan cities.", exampleKo: "많은 젊은이들이 대도시에서 일자리를 찾기 위해 시골 지역을 떠나고 있다." },
            { id: 3, word: "feed", synonyms: "nourish, graze", meaning: "v. 먹이를 주다, 먹여 살리다", part: "v.", example: "Birds use their beaks to collect seeds and insects to feed their young.", exampleKo: "새들은 새끼들을 먹이기 위해 부리를 사용하여 씨앗과 곤충을 모은다." },
            { id: 4, word: "contradiction", synonyms: "paradox, inconsistency", meaning: "n. 모순", part: "n.", example: "There is a clear contradiction between the two witness statements regarding the accident.", exampleKo: "사고와 관련하여 두 목격자의 진술 사이에는 명백한 모순이 존재한다." },
            { id: 5, word: "spectacular", synonyms: "splendid, impressive, sensational", meaning: "adj. 멋진, 장엄한", part: "adj.", example: "The volcanic eruption created a spectacular display of light and ash in the night sky.", exampleKo: "화산 폭발은 밤하늘에 멋진 빛과 재의 광경을 만들어냈다." },
            { id: 6, word: "malady", synonyms: "disease, ailment, illness", meaning: "n. 병", part: "n.", example: "The doctor sought to identify the mysterious malady that was affecting the villagers.", exampleKo: "의사는 마을 사람들에게 영향을 미치고 있는 의문의 병을 확인하고자 했다." },
            { id: 7, word: "advent", synonyms: "arrival, appearance", meaning: "n. 출현", part: "n.", example: "The advent of the internet has completely transformed how people communicate globally.", exampleKo: "인터넷의 출현은 사람들이 전 세계적으로 소통하는 방식을 완전히 바꾸어 놓았다." },
            { id: 8, word: "voracious", synonyms: "insatiable, greedy, gluttonous", meaning: "adj. 만족할 줄 모르는, 탐욕적인", part: "adj.", example: "Caterpillars are known for their voracious appetite, consuming leaves continuously.", exampleKo: "애벌레는 끊임없이 잎을 갉아먹는 탐욕적인 식성으로 잘 알려져 있다." },
            { id: 9, word: "unbridled", synonyms: "unrestrained, unrestricted, uncontrolled", meaning: "adj. 억제되지 않은", part: "adj.", example: "The unbridled growth of the city has led to severe traffic congestion and pollution.", exampleKo: "도시의 억제되지 않은 성장은 심각한 교통 혼잡과 오염을 초래했다." },
            { id: 10, word: "amass", synonyms: "accumulate, collect, gather", meaning: "v. 모으다", part: "v.", example: "Successful business leaders often amass significant wealth throughout their careers.", exampleKo: "성공한 비즈니스 리더들은 종종 커리어 전반에 걸쳐 상당한 부를 모은다." },
            { id: 11, word: "collaborate", synonyms: "effort together, cooperate", meaning: "v. 협력하다", part: "v.", example: "Researchers from different universities decided to collaborate on the climate change study.", exampleKo: "서로 다른 대학의 연구원들이 기후 변화 연구에 대해 협력하기로 결정했다." },
            { id: 12, word: "inevitable", synonyms: "certain, unavoidable, iescapable, fixed", meaning: "adj. 불가피한", part: "adj.", example: "As the sun sets, the temperature drop in the desert becomes inevitable.", exampleKo: "해가 지면서 사막의 기온 하락은 불가피해진다." },
            { id: 13, word: "arrest", synonyms: "seize, apprehend, capture", meaning: "v. 체포하다", part: "v.", example: "The police officers were able to arrest the suspect near the crime scene.", exampleKo: "경찰관들은 범죄 현장 근처에서 용의자를 체포할 수 있었다." },
            { id: 14, word: "typical", synonyms: "common, ordinary, usual, normal", meaning: "adj. 일반적인, 전형적인", part: "adj.", example: "Hot and humid weather is typical of tropical rainforests during the summer.", exampleKo: "덥고 습한 날씨는 여름철 열대 우림의 전형적인 특징이다." },
            { id: 15, word: "inadvertently", synonyms: "unintentionally, accidentally", meaning: "adv. 뜻하지 않게, 우연히", part: "adv.", example: "He inadvertently deleted the important files while clearing his computer storage.", exampleKo: "그는 컴퓨터 저장 공간을 정리하던 중 뜻하지 않게 중요한 파일을 삭제했다." },
            { id: 16, word: "surplus", synonyms: "extra, redundance, excess, excessive quantity", meaning: "n. 나머지, 잔여", part: "n.", example: "The country exported its surplus grain to nations facing severe food shortages.", exampleKo: "그 나라는 극심한 식량 부족에 직면한 국가들에 남는 곡물을 수출했다." },
            { id: 17, word: "sturdy", synonyms: "strong, robust, stalwart, muscular, stout", meaning: "adj. 튼튼한", part: "adj.", example: "The builders used sturdy oak beams to support the heavy roof of the cottage.", exampleKo: "건축업자들은 오두막의 무거운 지붕을 받치기 위해 튼튼한 오크나무 보를 사용했다." },
            { id: 18, word: "undergo", synonyms: "experience, suffer", meaning: "v. (어려운 일을) 겪다", part: "v.", example: "Astronauts must undergo rigorous training before they can travel into outer space.", exampleKo: "우주비행사들은 외우주로 여행하기 전에 엄격한 훈련을 겪어야(받아야) 한다." },
            { id: 19, word: "furnish", synonyms: "provide, supply, replenish", meaning: "v. 공급하다", part: "v.", example: "The library agreed to furnish the necessary reference materials for the students.", exampleKo: "도서관은 학생들에게 필요한 참고 자료를 제공(공급)하기로 합의했다." },
            { id: 20, word: "in proximity to", synonyms: "close to, adjacent to, near, in the vicinity of", meaning: "phr. ~에 가까운", part: "phr.", example: "Living in proximity to a subway station is highly convenient for daily commuters.", exampleKo: "지하철역에 가까이 사는 것은 매일 출퇴근하는 사람들에게 매우 편리하다." }
        ],
        "23": [
            { id: 1, word: "strikingly", synonyms: "remarkably", meaning: "adv. 두드러지게", part: "adv.", example: "The twins looked strikingly similar, making it hard for teachers to tell them apart.", exampleKo: "그 쌍둥이는 두드러지게 닮아 보여서 선생님들이 그들을 구별하기 어려웠다." },
            { id: 2, word: "encourage", synonyms: "cheer up, hearten, motivate, prompt", meaning: "v. 격려하다", part: "v.", example: "Teachers always try to encourage students to ask questions during class.", exampleKo: "교사들은 수업 시간에 학생들이 질문을 하도록 항상 격려하려 노력한다." },
            { id: 3, word: "manipulation", synonyms: "deliberate alteration", meaning: "n. 조작, 속임수", part: "n.", example: "The investigation revealed extensive manipulation of the company's financial records.", exampleKo: "조사 결과 그 회사의 재무 기록에 대한 광범위한 조작이 드러났다." },
            { id: 4, word: "associated", synonyms: "connected, correlated, linked", meaning: "adj. 연관된", part: "adj.", example: "There are several health risks associated with a high-sugar diet.", exampleKo: "당분이 많은 식단과 연관된 몇 가지 건강상의 위험이 있다." },
            { id: 5, word: "bombard", synonyms: "strike, assault, assail", meaning: "v. 공격하다", part: "v.", example: "The enemy forces began to bombard the city walls with heavy artillery.", exampleKo: "적군은 중포로 성벽을 공격(포격)하기 시작했다." },
            { id: 6, word: "prohibitively", synonyms: "extremely, exorbitantly", meaning: "adv. 엄청나게", part: "adv.", example: "The cost of renting an apartment in the city center has become prohibitively high.", exampleKo: "도심에서 아파트를 렌트하는 비용은 엄청나게 비싸졌다." },
            { id: 7, word: "budding", synonyms: "emerging, nascent, not yet fully developed", meaning: "adj. 신진의", part: "adj.", example: "The music school aims to nurture budding talents in classical piano performance.", exampleKo: "그 음악 학교는 클래식 피아노 연주 분야의 신진 인재를 육성하는 것을 목표로 한다." },
            { id: 8, word: "mirror", synonyms: "reflect, echo", meaning: "v. 반영하다", part: "v.", example: "Children often mirror the behaviors and language of their parents.", exampleKo: "아이들은 종종 부모의 행동과 언어를 거울처럼 모방(반영)한다." },
            { id: 9, word: "tolerate", synonyms: "endure, stand, bear", meaning: "v. 견디다", part: "v.", example: "Some plants are able to tolerate extreme cold and survive in polar regions.", exampleKo: "어떤 식물들은 극심한 추위를 견뎌내고 극지방에서 살아남을 수 있다." },
            { id: 10, word: "reveal", synonyms: "show, unveil, uncover, expose, divulge", meaning: "v. 드러내다", part: "v.", example: "The museum curator decided to reveal the newly restored painting to the public.", exampleKo: "박물관 큐레이터는 새로 복원된 그림을 대중에게 공개(드러내)하기로 결정했다." },
            { id: 11, word: "perspective", synonyms: "view, prospect, vista", meaning: "n. 전망", part: "n.", example: "Traveling to different cultures can offer a broader perspective on world issues.", exampleKo: "다양한 문화를 여행하는 것은 세계적인 문제에 대한 더 넓은 시야를 제공할 수 있다." },
            { id: 12, word: "remnant", synonyms: "trace, remain, relics", meaning: "n. 잔재, 자취", part: "n.", example: "The stone arch was the only remaining remnant of the ancient castle.", exampleKo: "돌 아치는 고대 성의 유일하게 남아 있는 자취(유적)였다." },
            { id: 13, word: "evidence", synonyms: "proof, sign", meaning: "n. 증거, 징후", part: "n.", example: "The detective searched the room for any evidence that could link the suspect to the crime.", exampleKo: "형사는 용의자를 범죄와 연결시킬 수 있는 어떤 증거라도 찾기 위해 방을 수색했다." },
            { id: 14, word: "ample", synonyms: "sizeable, large, spacious, vast, capacious", meaning: "adj. 넓은", part: "adj.", example: "The conference room has ample space to accommodate all fifty participants comfortably.", exampleKo: "회의실은 50명의 참가자 모두를 편안하게 수용할 수 있는 넓은 공간을 갖추고 있다." },
            { id: 15, word: "slope", synonyms: "declivity, inclination, slant", meaning: "n. 경사", part: "n.", example: "The skiers raced down the steep slope of the snow-covered mountain.", exampleKo: "스키 선수들은 눈 덮인 산의 가파른 경사면을 따라 달려 내려갔다." },
            { id: 16, word: "structure", synonyms: "system, frame, organization", meaning: "n. 구조", part: "n.", example: "Engineers carefully examined the structure of the bridge to ensure it was safe.", exampleKo: "엔지니어들은 다리의 구조를 신중하게 검사하여 안전한지 확인했다." },
            { id: 17, word: "roster", synonyms: "list, register, rota", meaning: "n. 명부", part: "n.", example: "The coach announced the final roster of players for the upcoming tournament.", exampleKo: "감독은 다가오는 토너먼트에 참가할 최종 선수 명단을 발표했다." },
            { id: 18, word: "capture", synonyms: "seize, catch, snare", meaning: "v. 붙잡다, 포획하다", part: "v.", example: "The wildlife photographer managed to capture a stunning shot of the rare eagle.", exampleKo: "야생동물 사진작가는 그 희귀한 독수리의 멋진 장면을 포착하는(붙잡는) 데 성공했다." },
            { id: 19, word: "abound", synonyms: "overflow, fill with, teem, swarm with", meaning: "v. 풍부하다, 가득 차다", part: "v.", example: "The coastal waters of this island abound with colorful coral reefs and diverse fish.", exampleKo: "이 섬의 연안 해역에는 형형색색의 산호초와 다양한 물고기가 풍부하다." },
            { id: 20, word: "diffuse", synonyms: "spread, distribute", meaning: "v. 퍼뜨리다", part: "v.", example: "The scent of lavender began to diffuse slowly throughout the quiet room.", exampleKo: "라벤더 향이 조용한 방 전체로 서서히 퍼지기 시작했다." }
        ],
        "26": [
            { id: 1, word: "oblige", synonyms: "require, compel, force, impel", meaning: "v. 강요하다", part: "v.", example: "The law obliges parents to send their children to school.", exampleKo: "법은 부모들이 아이들을 학교에 보내도록 강요한다(의무화한다)." },
            { id: 2, word: "glean", synonyms: "gather, collect, reap", meaning: "v. 모으다", part: "v.", example: "Information is gleaned from various sources to form a complete report.", exampleKo: "완전한 보고서를 만들기 위해 다양한 출처에서 정보를 모은다." },
            { id: 3, word: "illustrate", synonyms: "represent, picture", meaning: "v. 묘사하다", part: "v.", example: "The lecturer used diagrams to illustrate the complex scientific process.", exampleKo: "강연자는 복잡한 과학적 과정을 묘사하기 위해 도표를 사용했다." },
            { id: 4, word: "shred", synonyms: "tear apart, cut, tatter", meaning: "v. (갈기갈기) 찢다", part: "v.", example: "The document was shredded to protect sensitive information.", exampleKo: "기밀 정보를 보호하기 위해 문서를 갈기갈기 찢었다." },
            { id: 5, word: "habitual", synonyms: "customary, regular, usual, accustomed", meaning: "adj. 습관적인, 평소의", part: "adj.", example: "His habitual lateness caused problems at the office.", exampleKo: "그의 습관적인 늦음은 사무실에서 문제를 일으켰다." },
            { id: 6, word: "obvious", synonyms: "apparent, conspicuous, clear, manifest", meaning: "adj. 명백한", part: "adj.", example: "The solution to the problem was obvious to everyone in the room.", exampleKo: "문제의 해결책은 방 안에 있는 모든 사람에게 명백했다." },
            { id: 7, word: "diminutive", synonyms: "small", meaning: "adj. 작은", part: "adj.", example: "The diminutive figure of the child stood in the doorway.", exampleKo: "그 아이의 작은 모습이 문간에 서 있었다." },
            { id: 8, word: "match", synonyms: "equal, peer, mate", meaning: "v. 필적하다; n. 맞수", part: "v.", example: "Few players could match his skill on the court.", exampleKo: "코트에서 그의 기술에 필적할 수 있는 선수는 거의 없었다." },
            { id: 9, word: "fiery", synonyms: "passionate, fervent, impetuous", meaning: "adj. 불같은", part: "adj.", example: "She gave a fiery speech that inspired the audience.", exampleKo: "그녀는 청중에게 영감을 주는 불같은(열정적인) 연설을 했다." },
            { id: 10, word: "discriminate", synonyms: "distinguish, discern", meaning: "v. 식별하다", part: "v.", example: "It is important to discriminate between high-quality and low-quality data.", exampleKo: "고품질 데이터와 저품질 데이터를 식별하는 것은 중요하다." },
            { id: 11, word: "ardent", synonyms: "enthusiastic, passionate, fervent, intense", meaning: "adj. 열정적인", part: "adj.", example: "An ardent supporter of the arts, he donated large sums to the museum.", exampleKo: "예술의 열정적인 지지자인 그는 박물관에 큰 금액을 기부했다." },
            { id: 12, word: "overstate", synonyms: "exaggerate, play up", meaning: "v. 과장하다", part: "v.", example: "The importance of a healthy diet cannot be overstated.", exampleKo: "건강한 식단의 중요성은 아무리 과장해도(강조해도) 지나치지 않다." },
            { id: 13, word: "from time to time", synonyms: "now and then", meaning: "phr. 때때로, 이따금", part: "phr.", example: "We still meet for dinner from time to time.", exampleKo: "우리는 여전히 때때로 저녁 식사를 위해 만난다." },
            { id: 14, word: "proceed", synonyms: "advance, progress", meaning: "v. 나아가다", part: "v.", example: "Work on the project is proceeding as planned.", exampleKo: "프로젝트 작업이 계획대로 나아가고(진행되고) 있다." },
            { id: 15, word: "cleanse", synonyms: "purity, clean", meaning: "v. 깨끗이 하다", part: "v.", example: "The skin should be cleansed thoroughly before applying the treatment.", exampleKo: "치료제를 바르기 전에 피부를 철저히 깨끗이 해야 한다." },
            { id: 16, word: "consider", synonyms: "contemplate, muse, deem", meaning: "v. 깊이 생각하다, 간주하다", part: "v.", example: "Please consider all the options before making a decision.", exampleKo: "결정을 내리기 전에 모든 옵션을 고려해(깊이 생각해) 보세요." },
            { id: 17, word: "substrate", synonyms: "substratum, underlying layer", meaning: "n. 하층, 기저", part: "n.", example: "The roots of the plant anchor it firmly into the substrate.", exampleKo: "식물의 뿌리는 그것을 하층(기저)에 단단히 고정시킨다." },
            { id: 18, word: "vacant", synonyms: "empty, void, unoccupied", meaning: "adj. 텅 빈", part: "adj.", example: "The house has been vacant for several months.", exampleKo: "그 집은 몇 달 동안 텅 비어 있었다." },
            { id: 19, word: "foremost", synonyms: "most respected, preeminent, supreme", meaning: "adj. 으뜸가는", part: "adj.", example: "He is the foremost expert in the field of archaeology.", exampleKo: "그는 고고학 분야에서 으뜸가는(최고의) 전문가이다." },
            { id: 20, word: "unencumbered by", synonyms: "free of", meaning: "phr. ~에 의해 방해받지 않는", part: "phr.", example: "Traveling light allows you to move unencumbered by heavy luggage.", exampleKo: "짐을 가볍게 하면 무거운 가방에 의해 방해받지 않고 이동할 수 있다." }
        ],
        "28": [
            { id: 1, word: "regulate", synonyms: "control, adjust", meaning: "v. 조절하다", part: "v.", example: "The body uses hormones to regulate various functions.", exampleKo: "신체는 다양한 기능을 조절하기 위해 호르몬을 사용한다." },
            { id: 2, word: "personnel", synonyms: "staff, employees, work force", meaning: "n. 직원", part: "n.", example: "All personnel are required to attend the safety training session.", exampleKo: "모든 직원들은 안전 교육 세션에 참석해야 한다." },
            { id: 3, word: "degree", synonyms: "measure, extent, scale", meaning: "n. 정도", part: "n.", example: "The success of the project depends to a large degree on the funding.", exampleKo: "프로젝트의 성공은 상당한 정도로 자금 지원에 달려 있다." },
            { id: 4, word: "vagary", synonyms: "uncertainty, sudden desire, caprice, whim", meaning: "n. 예측 불허의 변화", part: "n.", example: "Farmers must cope with the vagaries of the weather.", exampleKo: "농부들은 날씨의 예측 불허의 변화에 대처해야 한다." },
            { id: 5, word: "basic", synonyms: "essential", meaning: "n. 기본", part: "n.", example: "Food, water, and shelter are the basics of survival.", exampleKo: "음식, 물, 그리고 주거지는 생존의 기본이다." },
            { id: 6, word: "channel", synonyms: "direct, guide, convey", meaning: "v. (의도하는 방향으로) 돌리다", part: "v.", example: "She channeled her energy into her artistic work.", exampleKo: "그녀는 자신의 에너지를 예술 작업으로 돌렸다(쏟았다)." },
            { id: 7, word: "proximity", synonyms: "nearness, closeness", meaning: "n. 근접", part: "n.", example: "The hotel's proximity to the airport is its best feature.", exampleKo: "호텔의 공항과의 근접성이 가장 큰 장점이다." },
            { id: 8, word: "equip", synonyms: "furnish, provide", meaning: "v. (필요한 것을) 갖추어 주다", part: "v.", example: "The laboratory is equipped with state-of-the-art instruments.", exampleKo: "실험실은 최첨단 기구들을 갖추고 있다." },
            { id: 9, word: "jeopardize", synonyms: "threaten, endanger", meaning: "v. 위태롭게 하다", part: "v.", example: "The lack of funding could jeopardize the future of the project.", exampleKo: "자금 부족은 프로젝트의 미래를 위태롭게 할 수 있다." },
            { id: 10, word: "extend", synonyms: "stretch, reach, range", meaning: "v. (어떤 거리까지) 걸쳐 있다, 더 길게 만들다", part: "v.", example: "The desert extends for hundreds of miles.", exampleKo: "사막은 수백 마일에 걸쳐 있다." },
            { id: 11, word: "outlive", synonyms: "survive, outlast", meaning: "v. 살아남다, ~보다 더 (오래) 살다", part: "v.", example: "She outlived all of her siblings.", exampleKo: "그녀는 그녀의 모든 형제자매들보다 더 오래 살았다." },
            { id: 12, word: "provided", synonyms: "if, on condition that", meaning: "conj. 만약 ~이라면", part: "conj.", example: "You can borrow the car provided you return it by midnight.", exampleKo: "자정까지 돌려준다면(만약 ~이라면) 차를 빌려도 좋다." },
            { id: 13, word: "with respect to", synonyms: "in reference to, in terms of, with regard to", meaning: "phr. ~에 대하여", part: "phr.", example: "With respect to your request, we have reached a decision.", exampleKo: "당신의 요청에 대하여, 우리는 결정을 내렸다." },
            { id: 14, word: "alight", synonyms: "land, come down, settle", meaning: "v. 내리다", part: "v.", example: "The birds alighted on the branches of the old tree.", exampleKo: "새들이 고목의 나뭇가지에 내렸다(앉았다)." },
            { id: 15, word: "faction", synonyms: "side, coalition, group, ring, party", meaning: "n. 파벌", part: "n.", example: "The political party split into several rival factions.", exampleKo: "그 정당은 여러 경쟁 파벌로 나뉘었다." },
            { id: 16, word: "collective", synonyms: "accumulated, assembled", meaning: "adj. 집합된, 축적된", part: "adj.", example: "The decision was the result of our collective efforts.", exampleKo: "그 결정은 우리의 집합적인(공동의) 노력의 결과였다." },
            { id: 17, word: "urge", synonyms: "compulsion, impulse, drive", meaning: "n. 충동", part: "n.", example: "He felt a sudden urge to travel to a foreign country.", exampleKo: "그는 갑자기 외국으로 여행하고 싶은 충동을 느꼈다." },
            { id: 18, word: "mar", synonyms: "spoil, mangle, ruin, damage", meaning: "v. 망쳐 놓다", part: "v.", example: "The beautiful view was marred by the construction site.", exampleKo: "아름다운 경관이 공사 현장에 의해 망쳐졌다." },
            { id: 19, word: "obliterate", synonyms: "delete, erase, efface, eradicate, wipe out", meaning: "v. 제거하다", part: "v.", example: "The memory of the event was obliterated by time.", exampleKo: "그 사건에 대한 기억은 시간에 의해 제거되었다(잊혀졌다)." },
            { id: 20, word: "flawless", synonyms: "perfect, impeccable, faultless", meaning: "adj. 흠 없는", part: "adj.", example: "She gave a flawless performance on the piano.", exampleKo: "그녀는 피아노로 흠 없는 연주를 보여주었다." }
        ],
        "31": [
            { id: 1, word: "vagarious", synonyms: "changeable, whimsical, capricious, arbitrary", meaning: "adj. 변덕스러운", part: "adj.", example: "Her vagarious nature made it difficult for her friends to plan any stable events.", exampleKo: "그녀의 변덕스러운 성격은 친구들이 안정적인 행사를 계획하는 것을 어렵게 만들었다." },
            { id: 2, word: "alteration", synonyms: "change, modification", meaning: "n. 변경", part: "n.", example: "The architect suggested a minor alteration to the building's facade to improve its aesthetic appeal.", exampleKo: "건축가는 건물의 미적 매력을 높이기 위해 정면의 사소한 변경을 제안했다." },
            { id: 3, word: "seize", synonyms: "grip, take, clasp, grasp", meaning: "v. 움켜잡다", part: "v.", example: "The military forces moved quickly to seize the strategic port before reinforcements arrived.", exampleKo: "군대는 증원군이 도착하기 전에 전략적 항구를 움켜잡기(점령하기) 위해 빠르게 움직였다." },
            { id: 4, word: "whole", synonyms: "entire, total, full", meaning: "adj. 전체의, 완전한", part: "adj.", example: "The whole community gathered to celebrate the successful harvest.", exampleKo: "전체 공동체가 성공적인 수확을 축하하기 위해 모였다." },
            { id: 5, word: "added", synonyms: "extra, additional, supplemental", meaning: "adj. 여분의, 추가의", part: "adj.", example: "The new library provides added value to the neighborhood by offering free educational resources.", exampleKo: "새 도서관은 무료 교육 자원을 제공함으로써 이웃에게 추가적인 가치를 제공한다." },
            { id: 6, word: "foliage", synonyms: "leaves", meaning: "n. 잎", part: "n.", example: "The dense foliage of the rainforest provides a safe habitat for many rare species.", exampleKo: "열대 우림의 빽빽한 잎사귀들은 많은 희귀종들에게 안전한 서식지를 제공한다." },
            { id: 7, word: "outstanding", synonyms: "remarkable, prominent, excellent, eminent", meaning: "adj. 뛰어난", part: "adj.", example: "The student's outstanding performance on the exam earned her a full scholarship.", exampleKo: "그 학생의 뛰어난 시험 성적은 그녀에게 전액 장학금을 안겨주었다." },
            { id: 8, word: "patience", synonyms: "endurance, fortitude, perseverance, tolerance", meaning: "n. 인내", part: "n.", example: "Mastering a new language requires a great deal of patience and consistent practice.", exampleKo: "새로운 언어를 익히는 데는 많은 인내와 꾸준한 연습이 필요하다." },
            { id: 9, word: "compress", synonyms: "compact, condense, contract, squeeze", meaning: "v. 압축하다", part: "v.", example: "Engineers use specialized machinery to compress the waste into small, manageable blocks.", exampleKo: "엔지니어들은 폐기물을 작고 관리하기 쉬운 블록으로 압축하기 위해 전문 기계를 사용한다." },
            { id: 10, word: "euphoria", synonyms: "extreme happiness, ecstasy, rapture", meaning: "n. 행복감", part: "n.", example: "A sense of euphoria swept through the crowd when the team won the championship.", exampleKo: "팀이 우승했을 때 군중들 사이에 행복감이 휩쓸고 지나갔다." },
            { id: 11, word: "lucrative", synonyms: "gainful, profitable, advantageous, fruitful", meaning: "adj. 이익이 되는", part: "adj.", example: "The tech company's new software proved to be a lucrative investment.", exampleKo: "그 기술 회사의 새로운 소프트웨어는 수익성이 좋은(이익이 되는) 투자로 판명되었다." },
            { id: 12, word: "stand for", synonyms: "symbolize, represent", meaning: "phr. ~를 나타내다", part: "phr.", example: "In this ancient script, the bird symbol is believed to stand for freedom.", exampleKo: "이 고대 문자에서 새 상징은 자유를 나타내는 것으로 믿어진다." },
            { id: 13, word: "dissemination", synonyms: "spread, distribution, circulation, diffusion", meaning: "n. 보급, 전파", part: "n.", example: "The rapid dissemination of information via social media has changed modern politics.", exampleKo: "소셜 미디어를 통한 정보의 신속한 전파는 현대 정치를 바꾸어 놓았다." },
            { id: 14, word: "hue", synonyms: "tint, color, shade", meaning: "n. 빛깔, 색", part: "n.", example: "The sunset painted the sky in vibrant hues of orange and purple.", exampleKo: "노을이 하늘을 주황색과 보라색의 활기찬 색조로 물들였다." },
            { id: 15, word: "subsist", synonyms: "survive, endure, exist", meaning: "v. 존속하다", part: "v.", example: "Some desert plants are able to subsist on very small amounts of water.", exampleKo: "어떤 사막 식물들은 아주 적은 양의 물로도 존속할 수 있다." },
            { id: 16, word: "cumulate", synonyms: "build up, accumulate, amass, collect", meaning: "v. 쌓아 올리다, 모으다", part: "v.", example: "Small errors can cumulate over time and lead to a significant system failure.", exampleKo: "작은 오류들이 시간이 지나면서 쌓여(모여) 중대한 시스템 실패로 이어질 수 있다." },
            { id: 17, word: "excite", synonyms: "stimulate, encourage, instigate", meaning: "v. 자극하다, 고무하다", part: "v.", example: "The discovery of ancient ruins excited the curiosity of researchers worldwide.", exampleKo: "고대 유적의 발견은 전 세계 연구자들의 호기심을 자극했다." },
            { id: 18, word: "reckless", synonyms: "careless, rash, heedless, inadvertent", meaning: "adj. 무모한, 부주의한", part: "adj.", example: "The driver's reckless behavior on the highway resulted in a serious accident.", exampleKo: "고속도로에서 운전자의 무모한 행동은 심각한 사고를 초래했다." },
            { id: 19, word: "enthrall", synonyms: "fascinate, captivate, enchant, mesmerize", meaning: "v. 매혹하다", part: "v.", example: "The magician's performance enthralled the audience from start to finish.", exampleKo: "마술사의 공연은 시작부터 끝까지 관중들을 매혹했다." },
            { id: 20, word: "patchy", synonyms: "irregular, uneven, erratic", meaning: "adj. 고르지 않은", part: "adj.", example: "The grass in the garden was patchy due to the lack of consistent sunlight.", exampleKo: "정원의 잔디는 일관된 햇빛의 부족으로 인해 고르지 않았다." }
        ],
        "33": [
            { id: 1, word: "parcel out", synonyms: "administer, deal out, distribute, divide", meaning: "phr. 분할(분배)하다", part: "phr.", example: "The government decided to parcel out the land to local farmers for cultivation.", exampleKo: "정부는 경작을 위해 현지 농부들에게 땅을 분할(분배)하기로 결정했다." },
            { id: 2, word: "dwarf", synonyms: "pygmy", meaning: "n. 난쟁이", part: "n.", example: "The giant skyscraper dwarfs all the other buildings in the city center.", exampleKo: "거대한 고층 건물이 도심의 다른 모든 건물들을 작아 보이게 만든다(난쟁이로 만든다)." },
            { id: 3, word: "emissary", synonyms: "messenger, carrier, agent", meaning: "n. 사절", part: "n.", example: "The king sent an emissary to negotiate a peace treaty with the neighboring kingdom.", exampleKo: "왕은 이웃 왕국과 평화 조약을 협상하기 위해 사절을 보냈다." },
            { id: 4, word: "dichotomy", synonyms: "division", meaning: "n. 양분, 이분", part: "n.", example: "There is a clear dichotomy between the urban and rural lifestyles in this country.", exampleKo: "이 나라의 도시와 시골 생활 방식 사이에는 명확한 이분법(양분)이 존재한다." },
            { id: 5, word: "execute", synonyms: "perform, achieve, transact", meaning: "v. 수행하다", part: "v.", example: "The general was ordered to execute the military strategy with precision.", exampleKo: "장군은 군사 전략을 정밀하게 수행하라는 명령을 받았다." },
            { id: 6, word: "entangle", synonyms: "complicate, involve", meaning: "v. 뒤얽히게 하다", part: "v.", example: "The fishing net became entangled in the underwater rocks.", exampleKo: "낚시 그물이 수중 바위들에 뒤얽히게 되었다." },
            { id: 7, word: "furthermore", synonyms: "moreover, in addition", meaning: "adv. 더욱이", part: "adv.", example: "The new policy is cost-effective; furthermore, it is environmentally friendly.", exampleKo: "새로운 정책은 비용 효율적이다. 더욱이 환경 친화적이다." },
            { id: 8, word: "habitat", synonyms: "home, dwelling, living quarter", meaning: "n. 거주지", part: "n.", example: "Polar bears are losing their natural habitat due to the melting of Arctic ice.", exampleKo: "북극곰들은 북극 얼음이 녹으면서 자연 서식지(거주지)를 잃고 있다." },
            { id: 9, word: "density", synonyms: "concentration", meaning: "n. 농도, 밀도", part: "n.", example: "The high population density in the city makes traffic congestion a major issue.", exampleKo: "도시의 높은 인구 밀도는 교통 혼잡을 주요 문제로 만든다." },
            { id: 10, word: "collide", synonyms: "hit each other, smash, clash", meaning: "v. 충돌하다", part: "v.", example: "Two cars collided at the intersection, causing a minor traffic jam.", exampleKo: "교차로에서 두 차가 충돌하여 경미한 교통 정체를 일으켰다." },
            { id: 11, word: "preordained", synonyms: "determined beforehand, predestined", meaning: "adj. 예정된", part: "adj.", example: "Some cultures believe that every individual's fate is preordained by the stars.", exampleKo: "일부 문화권에서는 개개인의 운명이 별들에 의해 예정되어 있다고 믿는다." },
            { id: 12, word: "ratify", synonyms: "endorse, confirm, sanction, validate", meaning: "v. 승인하다", part: "v.", example: "The two nations met to ratify the agreement on international trade.", exampleKo: "두 국가는 국제 무역에 관한 협정을 승인하기 위해 만났다." },
            { id: 13, word: "astute", synonyms: "clever, shrewd, canny, sharp", meaning: "adj. 기민한", part: "adj.", example: "The astute investigator noticed a small detail that everyone else had missed.", exampleKo: "기민한 수사관은 다른 모든 사람들이 놓쳤던 작은 세부 사항을 알아차렸다." },
            { id: 14, word: "scatter", synonyms: "disperse, widely spread, dissipate, spread out", meaning: "v. 퍼뜨리다", part: "v.", example: "The wind scattered the dry leaves all over the garden.", exampleKo: "바람이 마른 잎들을 정원 곳곳에 퍼뜨렸다." },
            { id: 15, word: "archaic", synonyms: "primitive, ancient, antiquated, antique", meaning: "adj. 원시적인, 구식의", part: "adj.", example: "The law was criticized for being archaic and out of touch with modern society.", exampleKo: "그 법은 원시적이고(구식이고) 현대 사회와 동떨어져 있다는 비판을 받았다." },
            { id: 16, word: "medium", synonyms: "means, instrument", meaning: "n. 매체", part: "n.", example: "The artist uses watercolor as her primary medium for expression.", exampleKo: "작가는 수채화를 주된 표현 매체로 사용한다." },
            { id: 17, word: "proposition", synonyms: "suggestion, proposal", meaning: "n. 제안", part: "n.", example: "The company made a proposition to merge with its main competitor.", exampleKo: "회사는 주요 경쟁사와 합병하겠다는 제안을 했다." },
            { id: 18, word: "boom", synonyms: "flourish, thrive, prosper", meaning: "v. 번성하다", part: "v.", example: "The local economy began to boom after the discovery of oil in the region.", exampleKo: "지역 경제는 그 지역에서 석유가 발견된 후 번성하기 시작했다." },
            { id: 19, word: "vital", synonyms: "essential, important, indispensable", meaning: "adj. 필수적인", part: "adj.", example: "Access to clean water is vital for the survival of any community.", exampleKo: "깨끗한 물에 대한 접근은 모든 공동체의 생존을 위해 필수적이다." },
            { id: 20, word: "incoherent", synonyms: "disordered, unintelligible", meaning: "adj. 두서 없는", part: "adj.", example: "The witness's testimony was incoherent and difficult for the jury to follow.", exampleKo: "목격자의 증언은 두서가 없었고 배심원들이 따라가기 어려웠다." }
        ],
        "36": [
            { id: 1, word: "sustainable", synonyms: "endurable, bearable", meaning: "adj. 견딜 수 있는, 고갈되지 않는", part: "adj.", example: "Sustainable development is crucial for protecting the planet for future generations.", exampleKo: "지속 가능한 개발은 미래 세대를 위해 지구를 보호하는 데 결정적이다." },
            { id: 2, word: "sink", synonyms: "descend, drop to the bottom, submerge", meaning: "v. 가라앉다", part: "v.", example: "The heavy iron anchor began to sink quickly into the dark depths of the ocean.", exampleKo: "무거운 철제 닻이 바다의 어두운 깊은 곳으로 빠르게 가라앉기 시작했다." },
            { id: 3, word: "disintegrate", synonyms: "fall apart, crumble, break down", meaning: "v. 붕괴되다, 분해되다", part: "v.", example: "Ancient paper can disintegrate if it is exposed to high levels of humidity.", exampleKo: "고대 종이는 높은 습도에 노출되면 분해될 수 있다." },
            { id: 4, word: "unavoidable", synonyms: "inevitable, inescapable, ineluctable", meaning: "adj. 불가피한", part: "adj.", example: "Some degree of conflict is unavoidable when different cultures interact closely.", exampleKo: "서로 다른 문화가 긴밀히 소통할 때 어느 정도의 갈등은 불가피하다." },
            { id: 5, word: "respectable", synonyms: "estimable, honorable, reputable", meaning: "adj. 존경할만한", part: "adj.", example: "He worked hard to earn a respectable position within the local government.", exampleKo: "그는 지방 정부 내에서 존경할만한 지위를 얻기 위해 열심히 일했다." },
            { id: 6, word: "augment", synonyms: "add, increase", meaning: "v. 증가시키다", part: "v.", example: "The company hired extra staff to augment its production capacity during the holidays.", exampleKo: "회사는 휴일 동안 생산 능력을 증가시키기 위해 추가 직원을 고용했다." },
            { id: 7, word: "exert", synonyms: "apply, exercise, employ, wield", meaning: "v. (힘·능력 등을) 발휘하다", part: "v.", example: "Athletes must exert a tremendous amount of effort to succeed at the professional level.", exampleKo: "운동선수들은 프로 수준에서 성공하기 위해 엄청난 노력을 발휘해야 한다." },
            { id: 8, word: "endurance", synonyms: "stamina, patience, durability, lastingness", meaning: "n. 인내, 내구력", part: "n.", example: "Marathon runners require great endurance to complete the grueling 26-mile race.", exampleKo: "마라톤 선수들은 26마일의 혹독한 경주를 완주하기 위해 엄청난 인내력이 필요하다." },
            { id: 9, word: "celebrated", synonyms: "renowned, famous, well-known, distinguished", meaning: "adj. 유명한", part: "adj.", example: "The celebrated architect was invited to design the city's new central library.", exampleKo: "유명한 건축가는 도시의 새로운 중앙 도서관을 설계하도록 초청받았다." },
            { id: 10, word: "markedly", synonyms: "significantly, noticeably, substantially", meaning: "adv. 현저하게", part: "adv.", example: "The weather became markedly colder after the first snow of the season.", exampleKo: "그 시즌의 첫눈이 내린 후 날씨가 현저하게 더 추워졌다." },
            { id: 11, word: "institute", synonyms: "establish, start", meaning: "v. 수립하다, 설립하다", part: "v.", example: "The government decided to institute a new policy to promote renewable energy.", exampleKo: "정부는 재생 에너지를 장려하기 위해 새로운 정책을 수립하기로 결정했다." },
            { id: 12, word: "vein", synonyms: "blood vessel", meaning: "n. 정맥", part: "n.", example: "The surgeon carefully located the damaged vein to repair the circulation problem.", exampleKo: "외과의사는 순환 문제를 고치기 위해 손상된 정맥을 조심스럽게 찾아냈다." },
            { id: 13, word: "title", synonyms: "ownership", meaning: "n. 권리", part: "n.", example: "The legal document proved his title to the property inherited from his grandfather.", exampleKo: "그 법적 문서는 할아버지로부터 물려받은 재산에 대한 그의 권리를 증명했다." },
            { id: 14, word: "domestic", synonyms: "home, family, household", meaning: "adj. 가정의", part: "adj.", example: "Many domestic tasks, such as cleaning and cooking, were shared among family members.", exampleKo: "청소와 요리 같은 많은 가사(가정의) 업무들이 가족들 사이에서 공유되었다." },
            { id: 15, word: "induce", synonyms: "persuade, instigate, urge", meaning: "v. 설득하여 ~하게 하다", part: "v.", example: "The doctor prescribed medicine to induce sleep for the patient suffering from insomnia.", exampleKo: "의사는 불면증으로 고통받는 환자에게 잠을 유도(하게) 하기 위한 약을 처방했다." },
            { id: 16, word: "supplement", synonyms: "add to", meaning: "v. 보충하다", part: "v.", example: "She took vitamins to supplement her diet and ensure she got enough nutrients.", exampleKo: "그녀는 식단을 보충하고 충분한 영양소를 섭취하기 위해 비타민을 먹었다." },
            { id: 17, word: "cache", synonyms: "hidden place", meaning: "n. 은닉처", part: "n.", example: "Explorers discovered a secret cache of ancient coins hidden within the cave walls.", exampleKo: "탐험가들은 동굴 벽 안에 숨겨진 고대 동전들의 비밀 은닉처를 발견했다." },
            { id: 18, word: "surmise", synonyms: "speculate, guess, suppose, conjecture, hypothesize", meaning: "v. 추측하다", part: "v.", example: "Without direct evidence, the detectives could only surmise how the thief entered the building.", exampleKo: "직접적인 증거 없이, 형사들은 도둑이 어떻게 건물에 들어갔는지 추측할 수밖에 없었다." },
            { id: 19, word: "detract", synonyms: "reduce, diminish, lessen", meaning: "v. (가치, 명성 등을) 줄이다", part: "v.", example: "The minor flaws in the painting do not detract from its overall beauty and impact.", exampleKo: "그림의 작은 결점들이 전체적인 아름다움과 감동을 줄이지(훼손하지) 않는다." },
            { id: 20, word: "undertaking", synonyms: "enterprise, project, task", meaning: "n. 사업, 과제", part: "n.", example: "Building the transcontinental railroad was a massive undertaking for the young nation.", exampleKo: "대륙 횡단 철도를 건설하는 것은 젊은 국가에게 거대한 사업이었다." }
        ],
        "38": [
            { id: 1, word: "irreparable", synonyms: "irremediable, permanent, irrecoverable", meaning: "adj. 돌이킬 수 없는", part: "adj.", example: "The fire caused irreparable damage to the historic building's original structure.", exampleKo: "화재는 역사적 건물의 원래 구조에 돌이킬 수 없는 손상을 입혔다." },
            { id: 2, word: "proprietor", synonyms: "owner, landlord", meaning: "n. 소유주", part: "n.", example: "The proprietor of the small bookstore was known for his vast knowledge of literature.", exampleKo: "그 작은 서점의 소유주는 문학에 대한 방대한 지식으로 유명했다." },
            { id: 3, word: "vow", synonyms: "pledge, promise", meaning: "n. 서약", part: "n.", example: "The explorer made a solemn vow to return and complete the map of the region.", exampleKo: "탐험가는 돌아와서 그 지역의 지도를 완성하겠다는 엄숙한 서약을 했다." },
            { id: 4, word: "pledge", synonyms: "promise, oath, vow, swear", meaning: "n. 맹세", part: "n.", example: "The knight gave a pledge of loyalty to the king during the coronation ceremony.", exampleKo: "기사는 대관식 동안 왕에게 충성의 맹세를 했다." },
            { id: 5, word: "sphere", synonyms: "area, field", meaning: "n. 분야", part: "n.", example: "Developments in the digital sphere have transformed how we consume information.", exampleKo: "디지털 분야의 발전은 우리가 정보를 소비하는 방식을 바꾸어 놓았다." },
            { id: 6, word: "ingenious", synonyms: "inventive, creative, innovative, clever, original", meaning: "adj. 독창적인", part: "adj.", example: "The engineer came up with an ingenious solution to the complex structural problem.", exampleKo: "엔지니어는 그 복잡한 구조적 문제에 대해 독창적인 해결책을 제시했다." },
            { id: 7, word: "pound", synonyms: "beat, thrash, batter, strike", meaning: "v. 마구 치다", part: "v.", example: "The heavy rain began to pound against the roof of the small cabin in the woods.", exampleKo: "폭우가 숲속 작은 오두막의 지붕을 마구 치기 시작했다." },
            { id: 8, word: "remove", synonyms: "withdraw, extract, eliminate", meaning: "v. 끌어내다, 제거하다", part: "v.", example: "It is difficult to remove old stains from delicate silk fabrics without causing damage.", exampleKo: "섬세한 실크 천에서 손상을 입히지 않고 오래된 얼룩을 제거하는 것은 어렵다." },
            { id: 9, word: "formerly", synonyms: "previously, before, earlier, once", meaning: "adv. 이전에", part: "adv.", example: "The museum was formerly a royal palace before it was opened to the public.", exampleKo: "그 박물관은 대중에게 공개되기 전에는 이전에 왕궁이었다." },
            { id: 10, word: "innate", synonyms: "inborn, natural", meaning: "adj. 타고난", part: "adj.", example: "Some people have an innate ability to connect with animals on a deep level.", exampleKo: "어떤 사람들은 동물들과 깊은 수준에서 교감하는 타고난 능력을 가지고 있다." },
            { id: 11, word: "surge", synonyms: "increase, rise", meaning: "v. 증가(상승)하다", part: "v.", example: "A sudden surge in electricity caused the power grid to fail across the entire city.", exampleKo: "갑작스러운 전력 증가로 인해 도시 전역의 전력망이 마비되었다." },
            { id: 12, word: "principal", synonyms: "central, major, main, primal, prime, chief", meaning: "adj. 주요한", part: "adj.", example: "The principal reason for the migration was the search for better agricultural land.", exampleKo: "이동의 주요한 이유는 더 나은 경작지를 찾기 위해서였다." },
            { id: 13, word: "wiggle", synonyms: "move up and down, move from side to side, wriggle", meaning: "v. 이리저리 흔들다", part: "v.", example: "The child began to wiggle his toes in the warm sand at the beach.", exampleKo: "아이는 해변의 따뜻한 모래 속에서 발가락을 이리저리 흔들기 시작했다." },
            { id: 14, word: "countervail", synonyms: "oppose, counterbalance, offset", meaning: "v. 상쇄시키다", part: "v.", example: "The government introduced new subsidies to countervail the rising cost of living.", exampleKo: "정부는 치솟는 생활비를 상쇄시키기 위해 새로운 보조금을 도입했다." },
            { id: 15, word: "testify", synonyms: "provide evidence, prove", meaning: "v. 증명하다, 입증하다", part: "v.", example: "Several witnesses were called to testify in court regarding the events of that night.", exampleKo: "그날 밤의 사건들에 대해 법정에서 증언(증명)하기 위해 여러 목격자들이 소환되었다." },
            { id: 16, word: "customary", synonyms: "typical, habitual, traditional, accustomed", meaning: "adj. 관례적인, 습관적인", part: "adj.", example: "In many cultures, it is customary to bring a small gift when visiting someone's home.", exampleKo: "많은 문화권에서 누군가의 집을 방문할 때 작은 선물을 가져가는 것이 관례이다." },
            { id: 17, word: "indeed", synonyms: "in truth, in fact, surely, really", meaning: "adv. 정말로", part: "adv.", example: "The discovery of the ancient manuscript was indeed a major breakthrough for historians.", exampleKo: "고대 필사본의 발견은 정말로 역사학자들에게 중대한 돌파구였다." },
            { id: 18, word: "opaque", synonyms: "impenetrable, cloudy, filmy", meaning: "adj. 불투명한", part: "adj.", example: "The windows were covered in an opaque film to provide privacy for the residents.", exampleKo: "거주자들의 사생활 보호를 위해 창문들이 불투명한 필름으로 덮여 있었다." },
            { id: 19, word: "wrath", synonyms: "anger, fury, resentment, indignation", meaning: "n. 분노", part: "n.", example: "In ancient myths, natural disasters were often seen as expressions of divine wrath.", exampleKo: "고대 신화에서 자연재해는 종종 신의 분노의 표현으로 여겨졌다." },
            { id: 20, word: "ambling", synonyms: "leisurely, slow, easy", meaning: "adj. 느긋한", part: "adj.", example: "We spent the afternoon ambling through the narrow streets of the old town.", exampleKo: "우리는 구시가지의 좁은 거리들을 느긋하게 거닐며 오후를 보냈다." }
        ],
        "41": [
            { id: 1, word: "core", synonyms: "center, heart", meaning: "n. 핵심", part: "n.", example: "Ancient empires often sought to exploit new trade routes to enrich their treasuries.", exampleKo: "고대 제국들은 종종 국고를 풍요롭게 만들기 위해 새로운 무역 경로를 이용하고자 했다." },
            { id: 2, word: "erudite", synonyms: "logical, learned, educated, knowledgeable", meaning: "adj. 학식 있는", part: "adj.", example: "Professor Miller's erudite presentation on classical literature enthralled the audience.", exampleKo: "Miller 교수의 고전 문학에 대한 학식 있는 발표는 청중을 매료시켰다." },
            { id: 3, word: "statue", synonyms: "figure", meaning: "n. 조각상", part: "n.", example: "A colossal bronze statue was erected in the city center to honor the national hero.", exampleKo: "국가적 영웅을 기리기 위해 시 중심부에 거대한 청동 조각상이 세워졌다." },
            { id: 4, word: "conflicting", synonyms: "opposing, contrary, clashing", meaning: "adj. 상반(상충)되는", part: "adj.", example: "The witnesses gave conflicting accounts of the incident, making it difficult for investigators.", exampleKo: "목격자들은 그 사건에 대해 상반된 진술을 하여 조사관들을 어렵게 만들었다." },
            { id: 5, word: "ramification", synonyms: "consequence, effect, result", meaning: "n. 결과", part: "n.", example: "We must carefully consider the social ramifications of the new government policy.", exampleKo: "우리는 새로운 정부 정책의 사회적 결과들을 신중하게 고려해야 한다." },
            { id: 6, word: "boldly", synonyms: "bravely, daringly, courageously", meaning: "adv. 용감하게", part: "adv.", example: "The explorer boldly ventured into the uncharted territory despite the risks.", exampleKo: "탐험가는 위험에도 불구하고 미개척 영토로 용감하게 모험을 떠났다." },
            { id: 7, word: "insolent", synonyms: "impudent, impertinent, rude, audacious", meaning: "adj. 무례한", part: "adj.", example: "The teacher was taken aback by the student's insolent response to her question.", exampleKo: "선생님은 자신의 질문에 대한 학생의 무례한 답변에 당황했다." },
            { id: 8, word: "assembly", synonyms: "congress, legislature, Parliament", meaning: "n. 의회", part: "n.", example: "The national assembly passed the resolution after hours of intense debate.", exampleKo: "국회는 몇 시간 동안의 격렬한 토론 끝에 결의안을 통과시켰다." },
            { id: 9, word: "plunge", synonyms: "drop, dip, thrust", meaning: "v. 떨어뜨리다, 던져 넣다", part: "v.", example: "The stock market began to plunge following the announcement of the economic crisis.", exampleKo: "경제 위기 발표 이후 주식 시장이 급락하기 시작했다." },
            { id: 10, word: "abandonment", synonyms: "desertion, forsakenness", meaning: "n. 유기, 버림, 포기", part: "n.", example: "The sudden abandonment of the coastal village remains a mystery to historians.", exampleKo: "그 해안가 마을의 갑작스러운 유기는 역사학자들에게 미스터리로 남아 있다." },
            { id: 11, word: "prodigious", synonyms: "wonderful, marvelous, amazing, astonishing", meaning: "adj. 경이로운", part: "adj.", example: "The child pianist displayed a prodigious talent for classical music at a young age.", exampleKo: "그 어린 피아니스트는 어린 나이에 클래식 음악에 대한 경이로운 재능을 보여주었다." },
            { id: 12, word: "fractious", synonyms: "irritable, petulant, tetchy, fretful", meaning: "adj. 성미가 까다로운", part: "adj.", example: "The fractious atmosphere in the meeting made it difficult to reach a consensus.", exampleKo: "회의의 성미 까다로운(험악한) 분위기는 합의에 도달하는 것을 어렵게 만들었다." },
            { id: 13, word: "dispose", synonyms: "array, arrange, order", meaning: "v. 배치하다, 배열하다", part: "v.", example: "The general ordered his troops to dispose themselves along the defensive line.", exampleKo: "장군은 군대를 방어선을 따라 배치하라고 명령했다." },
            { id: 14, word: "configure", synonyms: "shape, form, mold", meaning: "v. ~의 형체로 만들다", part: "v.", example: "The software allows users to configure the settings to suit their personal needs.", exampleKo: "그 소프트웨어는 사용자가 자신의 개인적 필요에 맞게 설정을 구성할 수 있게 해준다." },
            { id: 15, word: "shudder", synonyms: "tremor, shiver, quiver, shake", meaning: "n. 떨림, 전율", part: "n.", example: "A shudder of fear ran through the crowd as the earthquake began.", exampleKo: "지진이 시작되자 군중들 사이에 공포의 전율이 흘렀다." },
            { id: 16, word: "capricious", synonyms: "unpredictable, fickle", meaning: "adj. 변덕스러운", part: "adj.", example: "The weather in this region is often capricious, changing from sun to rain in minutes.", exampleKo: "이 지역의 날씨는 종종 변덕스러워서, 몇 분 만에 맑음에서 비로 바뀐다." },
            { id: 17, word: "celestial", synonyms: "heavenly", meaning: "adj. 하늘의", part: "adj.", example: "Ancient cultures often associated celestial events with the actions of their gods.", exampleKo: "고대 문화들은 종종 천체 현상을 그들의 신의 행동과 연관시켰다." },
            { id: 18, word: "onset", synonyms: "beginning, opening, outbreak", meaning: "n. 시작", part: "n.", example: "The onset of winter brought a significant drop in temperature across the country.", exampleKo: "겨울의 시작은 전국적으로 기온의 상당한 하락을 가져왔다." },
            { id: 19, word: "intersect", synonyms: "cross, intercross", meaning: "v. 교차하다, 가로지르다", part: "v.", example: "The two main trade routes intersect at the thriving port city.", exampleKo: "두 개의 주요 무역로가 번성하는 항구 도시에서 교차한다." },
            { id: 20, word: "permit", synonyms: "allow, let", meaning: "v. 허락하다", part: "v.", example: "The authorities did not permit any unauthorized personnel to enter the secure area.", exampleKo: "당국은 승인되지 않은 인원이 보안 구역에 들어오는 것을 허락하지 않았다." }
        ],
        "43": [
            { id: 1, word: "absurd", synonyms: "illogical, irrational, unreasonable, inconsistent", meaning: "adj. 불합리한", part: "adj.", example: "The proposal to build a bridge across the entire ocean was dismissed as absurd.", exampleKo: "대양 전체를 가로지르는 다리를 건설하자는 제안은 불합리한 것으로 일축되었다." },
            { id: 2, word: "break with", synonyms: "separate from, discontinue an association", meaning: "phr. 관계를 끊다", part: "phr.", example: "The modern artist decided to break with the traditional techniques of his predecessors.", exampleKo: "현대 예술가는 전임자들의 전통적인 기술과의 관계를 끊기로 결정했다." },
            { id: 3, word: "uninitiated", synonyms: "inexperienced, unfamiliar", meaning: "adj. 미숙한", part: "adj.", example: "The complex financial report can be quite overwhelming to the uninitiated reader.", exampleKo: "복잡한 재무 보고서는 미숙한 독자에게 꽤 압도적일 수 있다." },
            { id: 4, word: "abhor", synonyms: "loathe, hate, detest", meaning: "v. 혐오하다", part: "v.", example: "Many people abhor the use of violence as a means to achieve political goals.", exampleKo: "많은 사람들은 정치적 목표를 달성하기 위한 수단으로 폭력을 사용하는 것을 혐오한다." },
            { id: 5, word: "urban", synonyms: "civic, municipal", meaning: "adj. 도시의", part: "adj.", example: "Urban planners are focusing on creating more green spaces within the city center.", exampleKo: "도시 계획가들은 도심 내에 더 많은 녹지 공간을 조성하는 데 집중하고 있다." },
            { id: 6, word: "antiseptic", synonyms: "clean, sterile, sanitary", meaning: "adj. 청결한, 위생적인", part: "adj.", example: "It is essential to use an antiseptic solution to clean wounds and prevent infection.", exampleKo: "상처를 깨끗이 하고 감염을 예방하기 위해 소독(청결) 용액을 사용하는 것이 필수적이다." },
            { id: 7, word: "scent", synonyms: "fragrance, perfume, odor", meaning: "n. 향기, 냄새", part: "n.", example: "The gentle scent of lavender filled the room, creating a relaxing atmosphere.", exampleKo: "라벤더의 은은한 향기가 방을 채우며 편안한 분위기를 조성했다." },
            { id: 8, word: "congested", synonyms: "overcrowded, crowded", meaning: "adj. 혼잡한", part: "adj.", example: "The city's main highways become heavily congested during the morning rush hour.", exampleKo: "도시의 주요 고속도로는 아침 출근 시간 동안 심하게 혼잡해진다." },
            { id: 9, word: "votary", synonyms: "devotee, admirer, faithful follower", meaning: "n. (특정 종교의) 신봉자", part: "n.", example: "As a lifelong votary of classical music, he attended every opera performance.", exampleKo: "클래식 음악의 평생 신봉자로서, 그는 모든 오페라 공연에 참석했다." },
            { id: 10, word: "appreciably", synonyms: "significantly, noticeably, considerably", meaning: "adv. 뚜렷하게, 상당히", part: "adv.", example: "The quality of the service has improved appreciably since the new manager took over.", exampleKo: "새로운 매니저가 취임한 이후 서비스 품질이 눈에 띄게 개선되었다." },
            { id: 11, word: "secluded", synonyms: "remote, isolated, solitary", meaning: "adj. 외딴", part: "adj.", example: "The famous author retreated to a secluded cabin in the mountains to write his novel.", exampleKo: "유명한 작가는 소설을 쓰기 위해 산속의 외딴 오두막으로 물러났다." },
            { id: 12, word: "incorporate", synonyms: "combine, include, integrate", meaning: "v. 통합하다", part: "v.", example: "The new design will incorporate advanced safety features to protect passengers.", exampleKo: "새로운 디자인은 승객들을 보호하기 위해 고급 안전 기능들을 통합할 것이다." },
            { id: 13, word: "curiously", synonyms: "surprisingly", meaning: "adv. 신기하게도", part: "adv.", example: "Curiously, the ancient artifacts remained untouched for centuries in the hidden chamber.", exampleKo: "신기하게도, 그 고대 유물들은 숨겨진 방에서 수세기 동안 손대지 않은 채로 남아 있었다." },
            { id: 14, word: "settle down", synonyms: "calm down, pacify", meaning: "phr. 진정시키다", part: "phr.", example: "It took some time for the excited crowd to settle down after the exciting performance.", exampleKo: "흥미진진한 공연이 끝난 후 흥분한 군중이 진정되는 데 시간이 좀 걸렸다." },
            { id: 15, word: "exponential", synonyms: "explosive, incremental", meaning: "adj. 급격한", part: "adj.", example: "The technology sector has experienced exponential growth over the last decade.", exampleKo: "기술 분야는 지난 10년 동안 기하급수적인(급격한) 성장을 경험했다." },
            { id: 16, word: "inaugurate", synonyms: "begin, commence, install", meaning: "v. 개시하다", part: "v.", example: "The city will inaugurate a new park next week to provide more recreational spaces.", exampleKo: "도시는 더 많은 휴양 공간을 제공하기 위해 다음 주에 새로운 공원을 개시할 것이다." },
            { id: 17, word: "showcase", synonyms: "display, exhibit", meaning: "v. 전시하다", part: "v.", example: "The museum exhibition was designed to showcase the artistic achievements of the Renaissance.", exampleKo: "박물관 전시회는 르네상스의 예술적 성취를 보여주기(전시하기) 위해 기획되었다." },
            { id: 18, word: "weed out", synonyms: "remove, eliminate", meaning: "phr. 제거하다", part: "phr.", example: "The rigorous training program was intended to weed out candidates who were not fully committed.", exampleKo: "엄격한 훈련 프로그램은 완전히 전념하지 않는 후보자들을 걸러내기(제거하기) 위한 것이었다." },
            { id: 19, word: "erroneous", synonyms: "incorrect, mistaken, false", meaning: "adj. 잘못된", part: "adj.", example: "The scientist's initial hypothesis was based on erroneous assumptions about the environment.", exampleKo: "과학자의 초기 가설은 환경에 대한 잘못된 가정에 근거한 것이었다." },
            { id: 20, word: "for the sake of", synonyms: "for the purpose of", meaning: "phr. ~를 위하여", part: "phr.", example: "The volunteers worked tirelessly for the sake of improving the lives of local children.", exampleKo: "자원봉사자들은 지역 아이들의 삶을 개선하기 위해 지치지 않고 일했다." }
        ]
    },
    reading: {
        "2": {
            title: "Oceanic Biodiversity (대양의 생물 다양성)",
            passage: "Due to their typically modest size and tendency toward relative geographical isolation, oceanic islands contain far fewer species on average than equivalent continental areas. However, the exceptional islands of the Pacific demonstrate astonishing biodiversity that is unparalleled in other ocean island groups around the globe. Indeed, ever since Captain Cook's exploration of the Pacific revealed its new and unfamiliar creatures to the western world in the 1700s, scientific interest in island fauna and flora has flourished, and it is therefore no accident that the bulk of two chapters of Darwin's Origin of Species was devoted to the biogeography of Pacific islands in particular. Their <strong class='bg-slate-200 px-1 rounded'>propitious</strong> location at the crossroads of Asia and the Pacific Ocean, where a combination of complex geology, tropical latitudes, and dramatic differences in topography create almost every possible ecosystem on the planet, gives them a prominent position among the world's biodiversity hotspots.",
            translation: "일반적으로 크지 않은 규모와 상대적인 지리적 고립의 경향 때문에, 대양의 섬들은 동일한 면적의 대륙 지역에 비해 평균적으로 훨씬 더 적은 수의 개체 종을 가지고 있다. 하지만, 태평양의 이례적인 섬들은 전 세계의 다른 대양 섬들과 견줄 수 없는 놀라운 생물 다양성을 보여준다. 실제로, 1700년대에 쿡 선장의 태평양 탐험이 새롭고 낯선 생물들을 서방 세계에 드러낸 이후로 섬의 동식물상에 대한 과학자들의 관심은 커져 왔고, 따라서 다윈의 『종의 기원』의 두 개의 장의 대부분이 특히 태평양 섬의 생물 지리학에 집중된 것은 우연이 아니다. 복잡한 지질학, 열대성 위도, 그리고 지형의 극적인 차이의 결합은 아시아와 태평양의 교차로에 있는 섬들의 적절한(propitious) 위치에 지구상의 가능한 거의 모든 생태계를 만드는데, 이 위치는 전 세계의 생물 다양성이 많은 곳들 중에서도 이 섬들이 우위를 차지하게 해준다.",
            vocabExplanations: `
                <div class="pt-1.5 first:pt-0"><span class="font-bold text-hackers-600 font-mono">modest</span>: <strong>보통의, 보통 크기의 (not large, limited)</strong><br><p class="text-slate-500 mt-0.5">TOEFL 리딩 지문에서 '크기가 작거나 적당한 수준'을 나타낼 때 빈출되는 형용사입니다. (반의어: exorbitant, massive)</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">fauna and flora</span>: <strong>동식물군 (animals and plants of a region)</strong><br><p class="text-slate-500 mt-0.5">생태학/생물학 지문에서 필수적으로 등장하는 단어 쌍입니다. fauna는 동물군, flora는 식물군을 가리킵니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">propitious</span>: <strong>유리한, 길조의, 알맞은 (favorable, advantageous)</strong><br><p class="text-slate-500 mt-0.5">지리적이나 기후적 입지가 어떤 대상의 생존이나 발달에 '매우 알맞고 호의적임'을 의미하는 단골 출제 단어입니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">crossroads</span>: <strong>교차로, 중심지, 분기점 (central junction, intersection)</strong><br><p class="text-slate-500 mt-0.5">문명 간의 교류가 활발한 요충지나 지리적 융합 지점을 설명할 때 메타포로 빈번하게 인용됩니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">biodiversity hotspot</span>: <strong>생물 다양성 보존 구역</strong><br><p class="text-slate-500 mt-0.5">보존 가치가 높으나 파괴 위기에 처한 생물군 서식지를 뜻하는 학술 용어로, 과학/환경 관련 패시지에 자주 등장합니다.</p></div>
            `,
            q1: {
                text: "1. Why does the author mention Darwin's Origin of Species in the paragraph?",
                options: [
                    { key: "A", text: "To identify the source of the western world's knowledge about Pacific island species" },
                    { key: "B", text: "To contrast Darwin's findings in the Pacific with those of a previous explorer" },
                    { key: "C", text: "To highlight the uniqueness and importance of Pacific island biodiversity" },
                    { key: "D", text: "To emphasize the role of geography in the distribution of Pacific island species" }
                ],
                correct: "C",
                hint: "다윈이 쓴 불후의 저작 『종의 기원』에서 무려 두 개 장을 태평양 섬 지리에 할애했음을 강조하는 것은, 그만큼 태평양 지역의 놀랍고 특별한 생물 다양성의 독특함과 중요성을 독자에게 일깨워주기 위함입니다."
            },
            q2: {
                text: "2. The word <span class='bg-slate-200 px-1 rounded'>'propitious'</span> in the paragraph is closest in meaning to",
                options: [
                    { key: "A", text: "unusual" },
                    { key: "B", text: "favorable" },
                    { key: "C", text: "isolated" },
                    { key: "D", text: "convenient" }
                ],
                correct: "B",
                hint: "지리적 조건, 기후 등이 매우 알맞고 유리한 상태를 뜻하는 단어로 'favorable(호의적인, 알맞은)'이 문맥상 가장 직접적 동의어입니다."
            }
        },
        "7": {
            title: "Dolphin Intelligence (돌고래의 감성 지능)",
            passage: "Perhaps ironically, it is the notion that the dolphin is an extremely special organism that prevents some of the information regarding its emotional intelligence from being confirmed or disconfirmed. The same protective human forces that have led to its elevated legal status in the United States and many other countries around the world have also blocked certain experimental techniques, such as placing electrodes inside the brains of dolphins, which could help shed further light on their minds in general, and emotions in particular. Yet recent trends in bioethics have indefinitely prevented such an approach from being <strong class='bg-slate-200 px-1 rounded'>feasible</strong>, and thus ultimate confirmation of high emotional complexity of the dolphin is likely to remain out of reach in the foreseeable future.",
            translation: "아마 아이러니하게도, 이는 돌고래가 감성 지능에 관한 정보의 일부가 확인되거나 확인되지 않게 하는 것이 막힌 매우 특별한 생물이라는 개념일 것이다. 미국과 세계의 여러 다른 국가들에서 돌고래들의 법적 지위 상승을 이끌어낸 인간 세력 또한 일반적으로 돌고래들의 생각, 그리고 특히 감정에 대해 더욱 명백하게 밝히는 데 도움이 될 수 있는, 돌고래 두뇌 안에 전극 장착하기와 같은 특정한 실험적 기법들을 막아왔다. 그러나 최근의 생명 윤리 동향은 막연히 그러한 접근법이 실현 가능해지는(feasible) 것을 막았고, 따라서 돌고래의 높은 정서적 복잡성에 대한 궁극적인 확인은 가까운 장래에는 도달할 수 없을 것이다.",
            vocabExplanations: `
                <div class="pt-1.5 first:pt-0"><span class="font-bold text-hackers-600 font-mono">notion</span>: <strong>개념, 생각, 통념 (idea, belief, concept)</strong><br><p class="text-slate-500 mt-0.5">일반적으로 사회적 통념이나 사람들의 널리 퍼진 생각을 언급할 때 사용되는 중요 명사입니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">elevated</span>: <strong>높아진, 향상된, 숭고한 (promoted, raised, exalted)</strong><br><p class="text-slate-500 mt-0.5">지위(status)나 직위, 고도 등이 평소보다 높아진 상태를 서술할 때 활용됩니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">shed light on</span>: <strong>~을 설명하다, 밝히다 (clarify, reveal, explain)</strong><br><p class="text-slate-500 mt-0.5">'~에 빛을 비추다'라는 비유적 숙어로, 연구나 조사를 통해 어두운 의문을 풀어낼 때 즐겨 쓰입니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">feasible</span>: <strong>실행 가능한, 그럴듯한 (practicable, viable, possible)</strong><br><p class="text-slate-500 mt-0.5">어떤 아이디어나 기술적인 방법이 현실적으로 구현 가능한지를 따질 때 필수 등장하는 어휘입니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">out of reach</span>: <strong>손이 닿지 않는, 힘이 미치지 않는 (unachievable)</strong><br><p class="text-slate-500 mt-0.5">물리적인 거리뿐만 아니라 학술적인 목표나 기술적 구현이 당장 실현하기 힘들 때 관용적으로 쓰입니다.</p></div>
            `,
            q1: {
                text: "1. What can be inferred about the experimental technique mentioned in the paragraph?",
                options: [
                    { key: "A", text: "It was once used but did not produce definitive results." },
                    { key: "B", text: "It is considered to be unethical in many countries." },
                    { key: "C", text: "It is likely to be implemented in the near future." },
                    { key: "D", text: "It has shed light on the emotional intelligence of dolphins." }
                ],
                correct: "B",
                hint: "본문에서 생명 윤리(bioethics) 동향과 법적 지위 보호 운동 등으로 인해 뇌 속에 전극을 꽂는 실험이 원천 차단되었다고 서술하므로, 이러한 기법이 다수의 국가에서 비윤리적으로 여겨짐을 강하게 추론할 수 있습니다."
            },
            q2: {
                text: "2. The word <span class='bg-slate-200 px-1 rounded'>'feasible'</span> in the paragraph is closest in meaning to",
                options: [
                    { key: "A", text: "moral" },
                    { key: "B", text: "useful" },
                    { key: "C", text: "practicable" },
                    { key: "D", text: "comprehensible" }
                ],
                correct: "C",
                hint: "feasible은 어떠한 계획이나 방법이 '실행 가능한', '실현 가능한' 것을 의미하므로, 'practicable'이 완벽히 부합합니다."
            }
        },
        "12": {
            title: "Roman Military Logistics (로마 군대의 보급망과 지역 경제)",
            passage: "Along the roads and walls, and around the forts, sprang settlements whose civilian founders were drawn by the steady stream of income bequeathed to soldiers. The salaries of soldiers trickled down into the hands of local merchants, and the demand for products either stimulated local economies and created surpluses or stifled <strong class='bg-slate-200 px-1 rounded'>them</strong> by placing demands on the local resources that were unsustainable. In the northwest, for instance, the supply demands of the army were detrimental to the native economy, whereas in the southeast they were propitious. In any case, where Roman fortifications were built adjacent to existing villages, the Romans' management of logistics proffered opportunities for tradesmen and merchants to conduct business. Thus the army greatly influenced the local economy wherever it was present.",
            translation: "도로와 벽을 따라, 그리고 요새 주변으로 거류지가 나타났고, 이것의 민간인 설립자들은 군인들에게 상속되는 꾸준한 소득원에 이끌려 왔다. 군인들의 봉급이 지역 상인들의 손에까지 흘러내려 갔고, 제품에 대한 수요는 지역 경제를 활성화시키며 흑자를 창출하거나, 지속 가능하지 않은 지역 자원을 필요로 하게 되면서 그것들(them)을 억압했다. 예를 들어, 북서부 지역에서는 군대의 보급 수요가 토착 경제에 불이익을 주었던 반면, 남동부 지역에서는 좋은 것이었다. 로마의 요새가 기존의 마을에 인접하여 지어진 어떠한 경우에든, 로마인들의 병참 관리는 소매 상인과 무역상들이 사업을 할 수 있는 기회를 제공했다. 따라서, 군대는 그것이 존재했던 어디에서든지 지역 경제에 크게 영향을 미쳤다.",
            vocabExplanations: `
                <div class="pt-1.5 first:pt-0"><span class="font-bold text-hackers-600 font-mono">bequeathed</span>: <strong>(재산 등을) 남기다, 전하다 (passed on, handed down)</strong><br><p class="text-slate-500 mt-0.5">주로 유산이나 권리 등을 후대에 물려줄 때 사용되는 고급 동사입니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">trickle down</span>: <strong>(가난한 이들에게까지) 혜택이 흘러가다, 낙수 효과를 내다</strong><br><p class="text-slate-500 mt-0.5">상부의 소득이 점진적으로 하부 경제까지 퍼져나가는 현상을 묘사하는 경제학적 숙어입니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">detrimental</span>: <strong>해로운, 불이익을 주는 (harmful, damaging, prejudicial)</strong><br><p class="text-slate-500 mt-0.5">TOEFL에서 'beneficial'의 반의어로 매우 빈번하게 출제되는 핵심 형용사입니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">adjacent to</span>: <strong>~에 인접한, 이웃한 (next to, neighboring)</strong><br><p class="text-slate-500 mt-0.5">지리적 위치 관계를 설명할 때 'near'보다 구체적으로 '바로 옆에 붙어 있음'을 강조합니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">logistics</span>: <strong>병참, 물류, 실행 계획 (the coordination of a complex operation)</strong><br><p class="text-slate-500 mt-0.5">원래 군사 용어였으나 현재는 대규모 비즈니스나 프로젝트의 물자/인력 관리를 뜻하는 광범위한 용어로 쓰입니다.</p></div>
            `,
            q1: {
                text: "1. The word 'them' in the paragraph refers to",
                options: [
                    { key: "A", text: "merchants" },
                    { key: "B", text: "products" },
                    { key: "C", text: "economies" },
                    { key: "D", text: "surpluses" }
                ],
                correct: "C",
                hint: "문장에서 'either stimulated local economies... or stifled them' 구문으로 병렬을 이룹니다. 따라서 지칭하는 'them'은 복수 명사구인 'local economies'를 가리킵니다."
            },
            q2: {
                text: "2. In the paragraph, what is stated about the soldiers' demand for local products?",
                options: [
                    { key: "A", text: "It was mainly confined to the northwest and southeast parts of Rome." },
                    { key: "B", text: "It had both positive and negative effects on the local economy." },
                    { key: "C", text: "It did not have a significant influence on the local economy." },
                    { key: "D", text: "It was not fully exploited by local tradesmen and merchants." }
                ],
                correct: "B",
                hint: "북서부에서는 토착 경제에 부정적인 타격(detrimental)을 가했고, 남동부에서는 매우 호의적인 발전(propitious)을 유발했다고 상반되게 기록했으므로 긍정적 영향과 부정적 영향을 동시에 유발했음을 보여줍니다."
            }
        },
        "17": {
            title: "Stonehenge Purpose (스톤헨지의 목적)",
            passage: "Another prominent form of megalithic architecture is the stone circle, which is a ring-shaped group of megaliths. The most legendary of these structures is Stonehenge, a prehistoric monument located in southwest England that comprises numerous large stones set up in two concentric circles and surrounded by a ditch and a bank of earth. When one stands at the center of the enclosure on the morning of the summer solstice and looks out to the northeast, the sun rises directly above the Heelstone, a large, solitary rock that is situated well outside the main circle. Consequently, many scholars surmise that Stonehenge was constructed as a type of solar calendar to mark the passage of seasons, possibly providing guidance to farmers for their spring plantings. Some researchers even claim that the stones would have enabled ancient astronomers to predict lunar and solar eclipses, although this claim is less widely accepted. What <strong class='bg-slate-200 px-1 rounded'>they</strong> meant to the ancients may never be known, so the site represents one of the great historical unsolved mysteries.",
            translation: "거석 건축의 또 하나의 두드러지는 형태는 환상 열석인데, 이는 고리 모양의 거석군이다. 이 구조물 중 가장 전설적인 것은 스톤헨지로, 두 개의 동심원 모양으로 세워진 수많은 커다란 돌들로 이루어져 도랑과 흙더미로 둘러싸여 있는, 잉글랜드 남서부에 위치한 선사 시대 기념물이다. 하지 아침에 그 둘러싸인 곳의 중앙에 서서 북동쪽을 바라보면, 태양은 가장 큰 원 밖에 잘 자리 잡고 있는 크고 고립된 암석인 힐스톤의 바로 위로 떠 오른다. 결과적으로, 많은 학자들은 스톤헨지가 계절의 흐름을 나타내는 태양력의 일종으로 세워져서 아마도 봄철 파종을 위해 농부들에게 지표를 제공하는 것일 수 있다고 추정한다. 이 주장은 그다지 널리 받아들여지지는 않았지만, 일부 연구원들은 심지어 그 돌들이 고대 천문학자들로 하여금 월식과 일식을 예측하게 했을 것이라고 주장하기도 한다. 그것들(they)이 고대인들에게 의미했던 바는 절대 알려질 수 없을 것이기에, 그 유적은 역사상 엄청난 미해결 미스터리 중 하나를 나타낸다.",
            vocabExplanations: `
                <div class="pt-1.5 first:pt-0"><span class="font-bold text-hackers-600 font-mono">concentric</span>: <strong>동심원의 (sharing the same center)</strong><br><p class="text-slate-500 mt-0.5">기하학적인 구조나 고대 건축물의 배치를 설명할 때 자주 등장하는 전문 용어입니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">enclosure</span>: <strong>(울타리를 친) 구역, 에워싸인 장소 (enclosed area)</strong><br><p class="text-slate-500 mt-0.5">특정한 목적을 위해 경계를 지어 놓은 땅이나 공간을 의미합니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">surmise</span>: <strong>추측하다, 추정하다 (suppose, guess, conjecture)</strong><br><p class="text-slate-500 mt-0.5">증거가 불충분한 상태에서 조심스럽게 결론을 내릴 때 사용하는 학술적 동사입니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">solar calendar</span>: <strong>태양력 (calendar based on the sun's position)</strong><br><p class="text-slate-500 mt-0.5">인류 문명사에서 시간의 흐름을 측정하는 기준이 된 중요한 개념입니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">predict</span>: <strong>예측하다, 예보하다 (foretell, forecast, anticipate)</strong><br><p class="text-slate-500 mt-0.5">천문학이나 과학 지문에서 현상의 발생을 미리 알아내는 맥락에서 필수적인 단어입니다.</p></div>
            `,
            q1: {
                text: "1. According to the paragraph, which of the following is true about the purpose of Stonehenge?",
                options: [
                    { key: "A", text: "It may have provided information for agricultural workers." },
                    { key: "B", text: "It might have been used for mapping the constellations." },
                    { key: "C", text: "It likely functioned as a gathering site for prehistoric peoples." },
                    { key: "D", text: "It was probably used as a temple for religious sacrifices." }
                ],
                correct: "A",
                hint: "농부들에게 계절 변화의 일정을 안내해주어 봄철 파종(spring plantings) 시점을 알 수 있게 도움을 주었을 것이라 가정하므로 'agricultural workers(농부)'에게 정보를 제공했을 수 있다는 내용과 일맥상통합니다."
            },
            q2: {
                text: "2. The word <span class='bg-slate-200 px-1 rounded'>'they'</span> in the paragraph refers to",
                options: [
                    { key: "A", text: "researchers" },
                    { key: "B", text: "stones" },
                    { key: "C", text: "astronomers" },
                    { key: "D", text: "eclipses" }
                ],
                correct: "B",
                hint: "문맥상 고대인들에게 어떤 가치와 의미를 전달했는지 알 수 없다고 지칭한 미스테리의 주체는 구조물을 이루고 있는 거석들, 즉 'the stones(돌들)'을 가리킵니다."
            }
        },
        "22": {
            title: "Continental Drift (대륙 이동설)",
            passage: "In 1912, German geophysicist Alfred Wegener observed that many of the Earth's continents seem to fit together like pieces of a puzzle. He found the effect to be particularly noticeable in opposing land masses on either side of the Atlantic Ocean, noting that the west coast of Africa roughly matches the east coast of South America. Furthermore, Wegener came across paleontological journal articles that described the discovery of the same types of fossilized plants and animals from the same time periods in South America and Africa, and in North America and Europe. In light of this <strong class='bg-slate-200 px-1 rounded'>evidence</strong>, he proposed that long ago all of the continents had been a part of one supercontinent—which he named Pangaea, meaning \"all lands\"—and he argued that the continents had been slowly drifting apart over millions of years.",
            translation: "1912년에, 독일인 지구 물리학자 Alfred Wegener는 여러 지구 대륙들이 퍼즐 조각처럼 서로 잘 맞는 것처럼 보인다는 것을 깨달았다. 그는 대서양 양쪽에서 서로 대립되는 대륙에서 특히 눈에 띄는 결과를 발견했고, 아프리카 서해안이 남아메리카 대륙의 동해안과 거의 일치한다는 것에 주목했다. 더욱이, Wegener는 남아메리카와 아프리카, 북아메리카와 유럽에서 같은 기간으로부터의 같은 유형의 화석화된 식물과 동물의 발견에 대해 서술했던 고생물학적 저널의 기사를 접하게 되었다. 이 증거를 고려하여, 그는 모든 대륙이 오래 전 자신 '모든 땅'이라는 의미의 판게아라는 이름을 붙였던 초대륙의 일부였다고 제안했고, 그 대륙들이 수백만 년 동안 천천히 이동해(지나며 갈라져) 온 것이라고 주장했다.",
            vocabExplanations: `
                <div class="pt-1.5 first:pt-0"><span class="font-bold text-hackers-600 font-mono">land masses</span>: <strong>대륙, 거대한 땅덩어리 (large areas of land)</strong><br><p class="text-slate-500 mt-0.5">지질학 지문에서 대륙이나 큰 섬을 가리키는 공식적인 표현입니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">paleontological</span>: <strong>고생물학의 (relating to fossils)</strong><br><p class="text-slate-500 mt-0.5">화석을 통해 과거의 생명체를 연구하는 학문 분야를 뜻하는 전문 형용사입니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">came across</span>: <strong>~을 우연히 발견하다 (encountered, found by chance)</strong><br><p class="text-slate-500 mt-0.5">학자가 연구 도중 예상치 못하게 중요한 자료나 사실을 찾아낼 때 자주 쓰이는 구동사입니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">fossilized</span>: <strong>화석화된 (preserved as a fossil)</strong><br><p class="text-slate-500 mt-0.5">유기체가 오랜 세월을 거쳐 돌처럼 굳어져 보존된 상태를 의미합니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">drifting apart</span>: <strong>서서히 멀어지다, 이동하다 (moving away from each other)</strong><br><p class="text-slate-500 mt-0.5">대륙 이동설의 핵심 개념으로, 거대한 판들이 서로 다른 방향으로 멀어지는 현상을 묘사합니다.</p></div>
            `,
            q1: {
                text: "1. According to the paragraph, which of the following is NOT true of Alfred Wegener?",
                options: [
                    { key: "A", text: "He noticed that the shapes of continents fit together." },
                    { key: "B", text: "He unearthed fossils in South America and Africa." },
                    { key: "C", text: "He consulted articles written by paleontologists." },
                    { key: "D", text: "He asserted the ancient existence of a supercontinent." }
                ],
                correct: "B",
                hint: "본문에서 베게너는 자신이 직접 화석을 발굴한 것이 아니라, 남아메리카와 아프리카 등에서 동일한 화석들이 발견되었다는 고생물학 학술지 기사들을 접했다고(came across paleontological journal articles) 했으므로, 화석을 직접 발굴했다는 (B)번이 일치하지 않는 설명(정답)입니다."
            },
            q2: {
                text: "2. The word <span class='bg-slate-200 px-1 rounded'>'evidence'</span> in the paragraph is closest in meaning to",
                options: [
                    { key: "A", text: "documentation" },
                    { key: "B", text: "survey" },
                    { key: "C", text: "knowledge" },
                    { key: "D", text: "hypothesis" }
                ],
                correct: "A",
                hint: "본문의 'evidence'는 주장이나 가설을 뒷받침하는 '증거 자료'를 뜻하므로, 문서화된 증거를 의미하는 'documentation'이 문맥상 가장 가까운 동의어입니다."
            }
        },
        "27": {
            title: "Desertification (사막화)",
            passage: "The mechanisms that have resulted in this transformation are still in effect, and collectively they are referred to as desertification, which can be defined as the encroachment of a desert environment into neighboring arid or semiarid regions, resulting in the degradation of the land to the extent that <strong class='bg-slate-200 px-1 rounded'>its</strong> biological capacity is severely curtailed. It is characterized by a rise in soil toxicity, increasing erosion, and the disappearance of native vegetation. While desertification naturally occurs in regions that are characterized by extensive or repeated droughts, it is also a consequence of human factors, such as overuse or mismanagement of land.",
            translation: "이 변화를 야기해 온 메커니즘은 여전히 효력을 가지며 집합적으로 사막화라고 불리는데, 이것은 사막 환경의 매우 건조하거나 반건조한 인근 지역으로의 잠식으로 정의될 수 있고, 그것의 생물학적 수용력을 심하게 축소시킬 정도까지의 땅의 악화를 야기한다. 토양 유독성 증가, 침식 증가와 고유 식생의 소멸로 특징지어진다. 사막화는 자연적으로 대규모의 혹은 반복되는 가뭄을 특징으로 하는 지역들에서 발생하는 한편, 그것은 또한 땅의 남용 혹은 그릇된 관리와 같은 인간 요인의 결과이기도 하다.",
            vocabExplanations: `
                <div class="pt-1.5 first:pt-0"><span class="font-bold text-hackers-600 font-mono">encroachment</span>: <strong>잠식, 침범 (intrusion, invasion)</strong><br><p class="text-slate-500 mt-0.5">사막화나 도시 확장 등 어떤 영역이 점진적으로 다른 영역을 파고드는 현상을 설명할 때 자주 쓰입니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">curtailed</span>: <strong>축소된, 삭감된 (reduced, shortened)</strong><br><p class="text-slate-500 mt-0.5">범위나 능력, 권리 등이 줄어들었음을 나타내는 격식 있는 단어입니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">arid</span>: <strong>건조한 (extremely dry, parched)</strong><br><p class="text-slate-500 mt-0.5">사막 기후를 묘사할 때 'dry' 대신 사용되는 학술적 표현입니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">toxicity</span>: <strong>유독성 (poisonousness)</strong><br><p class="text-slate-500 mt-0.5">환경 오염이나 토양 상태 변화를 설명할 때 등장하는 핵심 명사입니다.</p></div>
            `,
            q1: {
                text: "1. The word <span class='bg-slate-200 px-1 rounded'>'its'</span> in the paragraph refers to",
                options: [
                    { key: "A", text: "encroachment" },
                    { key: "B", text: "environment" },
                    { key: "C", text: "degradation" },
                    { key: "D", text: "land" }
                ],
                correct: "D",
                hint: "본문에서 'degradation of the land to the extent that its biological capacity...' 라고 하였으므로, 'its'는 바로 앞의 명사인 'land'를 가리킵니다."
            },
            q2: {
                text: "2. According to the paragraph, what can be inferred about desertification?",
                options: [
                    { key: "A", text: "It results in fluctuations in local weather patterns." },
                    { key: "B", text: "It is not generally a result of climate change." },
                    { key: "C", text: "It may happen without human involvement." },
                    { key: "D", text: "It only takes place in areas populated by humans." }
                ],
                correct: "C",
                hint: "본문에서 'While desertification naturally occurs...' 라고 언급하며 가뭄 등의 자연적 현상을 원인으로 꼽았으므로, 인간의 개입 없이도 발생할 수 있음을 추론할 수 있습니다."
            }
        },
        "32": {
            title: "Oil Paint vs. Tempera Paint (유화 vs 템페라 물감)",
            passage: "The versatility of oil paint offers artists a number of advantages in capturing the vivid color and detail of the real or imagined world. Because oil paints dry slowly, artists have ample time to mix them freely and make changes to existing brushstrokes before the paints dry. In contrast, tempera paint, the most direct predecessor of oil paint, utilizes diluted egg yolk, which binds to pigments somewhat like oil but which dries so quickly that any mistakes or unwanted marks are readily noticed and not as easy to repair or cover up. Moreover, the admixture of pigments with oils makes the majority of them somewhat translucent, so artists are able to generate very thin layers, or glazes, that when combined or stacked, produce the most vibrant of colors and contrasts as well as shadowy half-tones to dramatically portray the dynamic interaction between light and shadows. Furthermore, oil paints are considerably denser than other traditional paints, so they are ideal for applying thick brush strokes to maximize textures, which was an important goal of impressionists like Monet and Cezanne, who often sought to emphasize relief and the illusion of movement to provide an instant impression of the scenes and phenomena they perceived.",
            translation: "유화 물감의 다목적성은 예술가들에게 선명한 색상과 현실 및 가상 세계의 세부 요소를 정확히 담아내는데 많은 이득을 제공한다. 유화 물감은 천천히 건조되기 때문에, 예술가들에게는 물감을 자유롭게 혼합하며 물감이 마르기 전 기존 붓놀림에 변화를 줄 충분한 시간이 있었다. 그에 반해, 유화 바로 직전에 사용되었던 템페라 물감은 묽은 달걀 노른자를 사용하는데, 이는 물감은 어느 정도 기름처럼 만들지만 너무 빨리 건조되어 실수나 원치 않던 자국이 즉시 눈에 띄며 복구하거나 가리기가 쉽지 않게 된다. 게다가, 기름이 섞인 물감의 혼합물은 그것들 대다수를 어느 정도 반투명하게 만들어서, 화가들이 아주 얇은 겹, 즉 갈칠이 가능하게 하며, 혼합되거나 덧칠이 되었을 때, 빛과 그림자 사이에서 동적인 상호작용을 극적으로 그려내기 위해, 어두운 명암의 중간 톤뿐 아니라 가장 선명한 색상과 대조를 만들어낸다. 더욱이, 유화 물감은 다른 전통 물감보다 명암이 상당히 강해서, 질감을 극대화하기 위한 강한 붓놀림을 표현하는 데 이상적이며, 이는 대개 선명함을 강조하는 것을 추구하며, 자신들이 인식한 장면과 현상의 순간적인 인상을 제공하는 동적 효과의 환영을 추구했던, 모네와 세잔과 같은 인상파 화가들의 한 가지 중요한 목표였다.",
            vocabExplanations: `
                <div class="pt-1.5 first:pt-0"><span class="font-bold text-hackers-600 font-mono">versatility</span>: <strong>다재다능함, 다목적성 (adaptability, flexibility)</strong><br><p class="text-slate-500 mt-0.5">여러 분야에서 유연하게 사용될 수 있는 성질을 의미합니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">predecessor</span>: <strong>전임자, 이전 것 (ancestor, forerunner)</strong><br><p class="text-slate-500 mt-0.5">어떤 사물이나 사람 이전에 있었던 존재를 가리킵니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">admixture</span>: <strong>혼합물 (mixture, combination)</strong><br><p class="text-slate-500 mt-0.5">두 가지 이상의 물질이 섞여 있는 상태를 뜻합니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">translucent</span>: <strong>반투명한 (semi-transparent)</strong><br><p class="text-slate-500 mt-0.5">빛을 어느 정도 통과시키지만 형체를 뚜렷하게는 보여주지 않는 성질입니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">vibrant</span>: <strong>활기찬, 강렬한 (energetic, vivid)</strong><br><p class="text-slate-500 mt-0.5">색채가 선명하거나 생동감이 넘치는 것을 묘사합니다.</p></div>
            `,
            q1: {
                text: "1. What is mentioned in the paragraph as a comparative difference between oil paint and tempera paint?",
                options: [
                    { key: "A", text: "Oil paint dries much more rapidly than tempera paint." },
                    { key: "B", text: "With oil paint, brush strokes must be made more quickly." },
                    { key: "C", text: "Tempera paint contains a less effective binder for pigments." },
                    { key: "D", text: "With tempera paint, repairing errors is more challenging." }
                ],
                correct: "D",
                hint: "본문에서 템페라 물감은 너무 빨리 말라서 실수나 원치 않는 흔적이 쉽게 눈에 띄고 복구하거나 덮기 어렵다고 언급되어 있습니다."
            },
            q2: {
                text: "2. The word <span class='bg-slate-200 px-1 rounded'>'them'</span> in the paragraph refers to",
                options: [
                    { key: "A", text: "egg yolks" },
                    { key: "B", text: "mistakes" },
                    { key: "C", text: "unwanted marks" },
                    { key: "D", text: "pigments" }
                ],
                correct: "D",
                hint: "문맥상 안료(pigments)와 기름의 혼합물이 그것들(them), 즉 안료의 대다수를 반투명하게 만든다고 서술하고 있습니다."
            }
        },
        "37": {
            title: "The Development of Printing in Europe (유럽의 인쇄술 발전)",
            passage: "Europe, in contrast, was much slower to develop printing. For most of the Middle Ages, written works were produced by scribes who transcribed books by hand, an <strong class='bg-slate-200 px-1 rounded'>arduous</strong> and painstakingly slow process. Rising literacy rates and a strong market for indulgences—slips of paper that gave the purchaser absolution from sin—led to a steep rise in the demand for written goods, which in turn led to an increase in the number of scriptoria, or writing shops. Woodblock printing arrived in Europe in the late 1300s, but because so much time was required to craft each block and the quality of the resulting prints was often poor, the technology was generally not used to print lengthier works. Instead, woodblock printers focused their efforts on small prints of images, such as those found on playing cards.",
            translation: "그 반대로 유럽에서는, 인쇄술을 발전시키는 것이 훨씬 더 더뎠다. 중세시대 대부분에, 서면으로 된 작품들은 몹시 힘들고 공을 들여 천천히 해야 하는 과정인, 수기로 책을 필사하는 필사자들에 의해 제작되었다. 증가하는 식자율과 구매자에게 죄에 대한 용서를 전하는 편지인 면죄부에 대한 강한 수요는 서면으로 된 제품에 대한 요구를 급격히 증가시켰고, 이것은 결국 필사실, 즉 필사 상점 수의 증가로 이어졌다. 목판 인쇄는 1300년대 후반 유럽에 들어왔지만, 각각의 판을 정교하게 만들기에 너무 많은 시간이 요구되었고, 인쇄 결과물의 질이 대개 좋지 않았기 때문에 그 기술은 통상적으로 길이가 긴 작품을 인쇄하는 데 이용되지 않았다. 대신에, 목판 인쇄업자들은 트럼프 카드에서 찾을 수 있는 이미지를 인쇄한 작은 판화물에 노력의 초점을 맞추었다.",
            vocabExplanations: `
                <div class="pt-1.5 first:pt-0"><span class="font-bold text-hackers-600 font-mono">arduous</span>: <strong>몹시 힘든, 고된 (laborious, strenuous, difficult)</strong><br><p class="text-slate-500 mt-0.5">상당한 노력과 인내를 요구하는 매우 힘든 과정을 묘사할 때 자주 쓰입니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">painstakingly</span>: <strong>공들여, 정성껏 (thoroughly, carefully)</strong><br><p class="text-slate-500 mt-0.5">매우 세심하고 철저하게 무언가를 수행하는 방식을 나타냅니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">indulgences</span>: <strong>면죄부 (remission of punishment for sins)</strong><br><p class="text-slate-500 mt-0.5">중세 가톨릭 교회에서 죄에 대한 형벌을 면제해준다는 증서로, 인쇄술 초기 수요의 큰 비중을 차지했습니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">scriptoria</span>: <strong>필사실 (rooms in monasteries used for writing and copying manuscripts)</strong><br><p class="text-slate-500 mt-0.5">주로 수도원에서 필사본을 제작하고 복사하던 장소를 의미합니다.</p></div>
                <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">woodblock printing</span>: <strong>목판 인쇄 (printing technique using carved wooden blocks)</strong><br><p class="text-slate-500 mt-0.5">나무 판에 글자나 그림을 새겨 찍어내는 인쇄 방식으로, 금속 활자 이전의 기술입니다.</p></div>
            `,
            q1: {
                text: "1. The word <span class='bg-slate-200 px-1 rounded'>'arduous'</span> in the paragraph is closest in meaning to",
                options: [
                    { key: "A", text: "unpopular" },
                    { key: "B", text: "intimidating" },
                    { key: "C", text: "aggressive" },
                    { key: "D", text: "laborious" }
                ],
                correct: "D",
                hint: "arduous는 '몹시 힘든', '고된'을 의미하며, 'laborious'가 가장 가까운 동의어입니다."
            },
            q2: {
                text: "2. According to the paragraph, which of the following is true of woodblock printing?",
                options: [
                    { key: "A", text: "It was originally developed by Europeans." },
                    { key: "B", text: "It was typically performed in scriptoria." },
                    { key: "C", text: "It was faster than transcribing books by hand." },
                    { key: "D", text: "It was usually not used for lengthy materials." }
                ],
                correct: "D",
                hint: "지문에서 'the technology was generally not used to print lengthier works'라고 언급되어 있습니다."
            },
            "42": {
                day: "Day 42",
                title: "The Black Death and Its Impact (흑사병과 그 영향)",
                passage: `In the middle of the fourteenth century, Europe was struck by a devastating epidemic known as the Black Death, which was actually part of a multi-regional pandemic that affected Africa, Asia, and the Middle East. Although there is some debate about the exact nature of the illness, the historical record suggests that it was most likely an extremely virulent strain of the bubonic plague, a bacterial infection spread by the fleas found on rats and many other animals. Regardless of its source, the disease came with catastrophic results, with some estimates placing the death toll as high as one third of the overall population.`,
                translation: `14세기 중반, 유럽은 흑사병이라고 알려진 치명적인 전염병에 휩싸였는데, 이는 사실 아프리카, 아시아, 그리고 중동에 영향을 미친 여러 지역에서 발생한 전 세계적인 유행병의 일종이었다. 이 병의 정확한 본질에 대해 일부 논쟁이 있지만, 역사적인 기록은 이것이 가히 림프절 페스트의 극도로 독한 변종으로, 쥐와 많은 다른 동물에서 발견되는 벼룩에 의해 확산되는 세균성 전염병일 수 있었다는 것을 암시한다. 이것의 원인과는 관계없이, 이 병은 파멸적인 결과와 함께 왔고, 일부 사망자 수 추정치는 전체 인구의 3분의 1 정도가 될 만큼 높았다.`,
                vocabExplanations: `
                    <div class="pt-1.5 first:pt-0"><span class="font-bold text-hackers-600 font-mono">epidemic</span>: <strong>전염병, 유행병 (outbreak of infectious disease)</strong><br><p class="text-slate-500 mt-0.5">특정 지역에서 일시적으로 널리 퍼지는 질병을 뜻합니다.</p></div>
                    <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">virulent</span>: <strong>치명적인, 맹독의 (extremely severe or harmful)</strong><br><p class="text-slate-500 mt-0.5">질병의 독성이 매우 강하고 치명적일 때 사용하는 형용사입니다.</p></div>
                    <div class="pt-1.5"><span class="font-bold text-hackers-600 font-mono">bubonic plague</span>: <strong>림프절 페스트 (the most common form of plague)</strong><br><p class="text-slate-500 mt-0.5">흑사병의 주요 형태 중 하나인 선페스트를 의미합니다.</p></div>
                `,
                q1: {
                    text: "1. The word \"it\" in the paragraph refers to",
                    options: [
                        { key: "A", text: "debate" },
                        { key: "B", text: "nature" },
                        { key: "C", text: "illness" },
                        { key: "D", text: "record" }
                    ],
                    correct: "C",
                    hint: "문맥상 'it'은 앞에서 언급된 'the illness'(질병)를 가리킵니다."
                },
                q2: {
                    text: "2. According to the paragraph, all of the following are true of the Black Death EXCEPT",
                    options: [
                        { key: "A", text: "Its devastating effect was limited to the European continent." },
                        { key: "B", text: "Its original source remains a subject of debate." },
                        { key: "C", text: "It was probably caused by a pathogen carried by fleas." },
                        { key: "D", text: "It killed as many as one out of every three people." }
                    ],
                    correct: "A",
                    hint: "지문에서 흑사병은 유럽뿐만 아니라 아프리카, 아시아, 중동에도 영향을 미친 다지역적 팬데믹(multi-regional pandemic)이었다고 명시되어 있습니다."
                }
            }
            }
            },
            speaking: {
            "4": {
            day: "Day 4",
            topic: "Spending Habits (지출 습관)",
            prompt: "I'd like to ask you a question about your spending habits. When you buy something, what influences you the most? For example, do you consider price, quality, convenience, or something else?",
            translation: "당신의 지출 습관에 대해 질문하고 싶습니다. 물건을 구매할 때 가장 큰 영향을 미치는 것은 무엇인가요? 예를 들어 가격, 품질, 편의성 또는 다른 것을 고려하시나요?",
            outline: `
                <p class="font-bold text-hackers-700">★ 선호 모델: Quality & Long-term Value (품질 및 장기적 가치)</p>
                <ul class="list-disc list-inside space-y-1 mt-2 text-slate-700">
                    <li><strong>핵심 주장:</strong> 내구성이 가장 중요하며, 장기적으로 가치 있는 프리미엄 품질의 제품을 선호함.</li>
                    <li><strong>예시 대조군:</strong> 비싼 고품질 신발 vs 저렴한 일회성 신발</li>
                    <li>비싼 제품은 3년 이상 거뜬히 지속되나, 저렴한 것은 불과 6개월 만에 망가져 오히려 유지 비용이 크게 늘어남을 제시.</li>
                </ul>
            `,
            modelAnswer: "I prioritize quality and long-term value over price. For example, I'd rather buy expensive, durable shoes that last for years than cheap ones that wear out quickly. This approach is more economical in the long run because it reduces the frequency of replacements."
            },
            "9": {
            day: "Day 9",
            topic: "Morning Routines (아침 루틴)",
            prompt: "I'd like to ask you a question about morning routines. Some people start their day with quiet activities, like meditation, while others opt for energetic activities, such as running or listening to upbeat music. Which do you prefer, and why?",
            translation: "아침 루틴에 대해 질문하고 싶습니다. 어떤 사람들은 명상과 같은 조용한 활동들로 하루를 시작하는 반면, 어떤 사람들은 달리기나 경쾌한 음악 감상과 같은 활기찬 활동을 선택합니다. 당신은 어떤 것을 선호하며 그 이유는 무엇인가요?",
            outline: `
                <p class="font-bold text-hackers-700">★ 선호 모델: Energetic Morning Routines (활기찬 아침 루틴)</p>
                <ul class="list-disc list-inside space-y-1 mt-2 text-slate-700">
                    <li><strong>논거 1:</strong> 하루 내내 고유한 에너지 레벨을 급격히 부스팅해줌. (조깅 + 신나는 비트 음악)</li>
                    <li><strong>논거 2:</strong> 신체 활동을 통한 엔도르핀 분비로 긍정적인 정신 무장 및 업무 효율성 극대화.</li>
                    <li>아침 운동을 하고 나면 업무 시간에 훨씬 머리가 깨어있고 명료하게(alert) 활약할 수 있음을 입증.</li>
                </ul>
            `,
            modelAnswer: "I prefer energetic morning routines because they significantly boost my energy levels for the entire day. Activities like jogging while listening to upbeat music release endorphins, which help me stay alert and mentally focused during my work hours."
            },
            "14": {
            day: "Day 14",
            topic: "Technology Dependence (기술 의존도)",
            prompt: "I would like to ask about using technology in daily life. Some people believe that the use of automated tools, such as smart assistants or AI-based apps, might make people overly dependent on technology. Do you agree that relying on these tools too much is a problem? Why or why not?",
            translation: "일상 생활에서 기술을 사용하는 것에 대해 질문하고 싶습니다. 일부 사람들은 스마트 어시스턴트나 AI 앱과 같은 자동화된 도구를 사용하면 사람들이 기술에 지나치게 의존하게 될 수 있다고 생각합니다. 이러한 도구에 너무 많이 의존하는 것이 문제라는 데 동의하시나요? 왜 그런가요?",
            outline: `
                <p class="font-bold text-hackers-700">★ 선호 모델: Agree with Excessive Reliance Problems (의존 심화 우려 동의)</p>
                <ul class="list-disc list-inside space-y-1 mt-2 text-slate-700">
                    <li><strong>논거 1:</strong> 인간의 비판적 사고력과 문제 해결 능력의 치명적 감퇴. (텍스트 요약 도구 과용으로 딥 리딩 능력 퇴화)</li>
                    <li><strong>논거 2:</strong> 인프라 붕괴/기기 오류 발생 시 극단적으로 취약해짐.</li>
                    <li><strong>개인 경험담:</strong> 여행 중 전원 차단으로 폰 예약 내역/구글 지도를 활용하지 못해 완전 고립된 조난 경험.</li>
                </ul>
            `,
            modelAnswer: "I agree that over-reliance on technology is a serious problem. It can weaken our critical thinking and problem-solving skills. For example, relying on AI for every task might reduce our ability to perform deep analysis. Furthermore, we become extremely vulnerable when technology fails, as I realized when my phone died during a trip."
            },
            "19": {
            day: "Day 19",
            topic: "Best Learning Styles (학습 스타일)",
            prompt: "I'd like to ask you a question about your learning style. When you want to learn something new, what method works best for you? For example, do you prefer reading, watching videos, attending lectures?",
            translation: "당신의 학습 스타일에 대해 질문하고 싶습니다. 당신은 새로운 것을 배우고 싶을 때, 어떤 방법이 가장 효과적인가요? 예를 들어, 읽기, 비디오 시청, 또는 강의 수강 중 어떤 것을 선호하시나요?",
            outline: `
                <p class="font-bold text-hackers-700">★ 선호 모델: Watching Videos (시각적 비디오 학습 선호)</p>
                <ul class="list-disc list-inside space-y-1 mt-2 text-slate-700">
                    <li><strong>논거 1:</strong> 복잡한 절차와 동적 흐름을 모션과 영상으로 직관적 습득 가능함. (예: 정교한 요리 테크닉 튜토리얼)</li>
                    <li><strong>논거 2:</strong> 텍스트 읽기보다 멀티미디어가 집중력을 훨씬 더 장기적으로 유지시킴. 지루함을 타파하고 엔터테인먼트적 동기 부여.</li>
                </ul>
            `,
            modelAnswer: "Watching videos is my preferred learning style because it is highly intuitive. It is much easier to understand complex procedures, like cooking or technical repairs, when you can see them in motion. Additionally, multimedia content keeps my attention longer than plain text does."
            },
            "24": {
            day: "Day 24",
            topic: "Food Preferences (음식 선호도)",
            prompt: "I'd like to ask you a question about your food preferences. When choosing what to eat, what matters most to you? Is it taste, health benefits, convenience, or new experiences?",
            translation: "당신의 음식 선호도에 대해 질문하고 싶습니다. 무엇을 먹을지 선택할 때, 무엇이 가장 중요한가요? 맛, 건강상의 이점, 편의성, 또는 새로운 경험 중에서 무엇인가요?",
            outline: `
                <p class="font-bold text-hackers-700">★ 선호 모델: Health Benefits (건강상의 이점 가장 중요함)</p>
                <ul class="list-disc list-inside space-y-1 mt-2 text-slate-700">
                    <li><strong>핵심 주장 1:</strong> 음식은 신체 기능과 면역력에 큰 영향을 미침 (food affects body function and immunity).</li>
                    <li><strong>경험담:</strong> 채소와 과일을 매일 먹기 시작한 뒤로 거의 아프지 않게 됨 (vegetables and fruits daily: rarely get sick).</li>
                    <li><strong>핵심 주장 2:</strong> 건강한 식사는 하루 종일 높은 에너지와 생산성을 유지하게 해 줌 (increases energy and productivity throughout the day).</li>
                </ul>
            `,
            modelAnswer: "Health benefits are my top priority when choosing food. I believe that what we eat directly impacts our physical function and immunity. Ever since I started eating more vegetables and fruits, I've noticed that I rarely get sick and maintain higher energy levels throughout the day."
            },
            "29": {
            day: "Day 29",
            topic: "Weekend Activities (주말 활동 선호도)",
            prompt: "I'd like to ask you a question about weekend activities. Some people prefer spending their weekends doing relaxing activities, like reading books or watching movies at home, while others opt for active pursuits, such as hiking, cycling, or playing sports. Which do you prefer, and why?",
            translation: "주말 활동에 대해 질문하고 싶습니다. 어떤 사람들은 집에서 책을 읽거나 영화를 보는 것과 같은 편안한 활동을 하며 주말을 보내는 것을 선호하는 반면, 다른 사람들은 하이킹, 사이클링 또는 스포츠 경기와 같은 활발한 활동을 선택합니다. 당신은 어떤 것을 선호하며 그 이유는 무엇인가요?",
            outline: `
                <p class="font-bold text-hackers-700">★ 선호 모델: Active Pursuits (활동적인 주말 활동 선호)</p>
                <ul class="list-disc list-inside space-y-1 mt-2 text-slate-700">
                    <li><strong>논거 1:</strong> Physical and mental health benefits (신체적, 정신적 건강 이점). 매주 주말 하이킹을 가면 체력이 길러지고 스트레스와 불안이 감소함.</li>
                    <li><strong>논거 2:</strong> Break from routine (일상에서 벗어남). 새로운 장소를 방문하면 기분이 전환되고 머리가 맑아짐.</li>
                </ul>
            `,
            modelAnswer: "I prefer active pursuits on weekends, such as hiking or cycling. These activities offer significant physical and mental health benefits by reducing stress and anxiety. Furthermore, visiting new places provides a refreshing break from my daily routine and helps me recharge for the week ahead."
            },
            "34": {
            day: "Day 34",
            topic: "Travel Planning (여행 계획)",
            prompt: "I'd like to ask you a question about travel planning. Some people prefer to plan every detail of their trips in advance, including making restaurant reservations and scheduling activities ahead of time, while others prefer to travel more spontaneously and make decisions as they go. Which approach do you prefer, and why?",
            translation: "여행 계획에 관한 질문을 하고 싶습니다. 어떤 사람들은 사전에 식당을 예약하고 활동을 계획하는 것을 포함해 여행의 모든 세부 사항을 계획하는 것을 선호하는 반면, 다른 사람들은 더 즉흥적으로 여행하며 그때그때 결정을 내리는 것을 선호합니다. 당신은 어떤 접근 방식을 선호하며, 그 이유는 무엇인가요?",
            outline: `
                <p class="font-bold text-hackers-700">★ 선호 모델: Detailed Planning (세부적인 계획 선호)</p>
                <ul class="list-disc list-inside space-y-1 mt-2 text-slate-700">
                    <li><strong>논거 1:</strong> Reduces stress and uncertainty. (스트레스와 불확실성 감소) 모든 것이 예약되어 있으면 현지에서 고민할 걱정이 없음.</li>
                    <li><strong>논거 2:</strong> Maximizes time efficiency. (시간 효율성 극대화) 세부 일정이 있으면 결정하는 데 시간을 낭비하지 않고 모든 주요 명소를 방문할 수 있음.</li>
                </ul>
            `,
            modelAnswer: "I prefer planning every detail of my trips in advance because it significantly reduces stress and uncertainty. When everything is booked ahead of time, I don't have to worry about where to eat or what to do next. Furthermore, a detailed itinerary maximizes time efficiency, allowing me to visit all major attractions without wasting time making decisions on the spot."
            },
            "39": {
            day: "Day 39",
            topic: "Trying a New Hobby (새로운 취미 시도)",
            prompt: "I'd like you to think back to the last time you tried a new recreational activity or hobby - something you hadn't done before. What was that activity? Why did you decide to try that activity? What did you enjoy about the experience?",
            translation: "당신이 마지막으로 새로운 여가 활동이나 취미를 시도했던 때를 떠올려 보세요 - 이전에 해본 적이 없는 것이요. 어떤 활동이었나요? 왜 그 활동을 시도하기로 결정했나요? 그 경험에서 무엇을 즐겼나요?",
            outline: `
                <p class="font-bold text-hackers-700">★ 선호 모델: Rock Climbing (암벽등반)</p>
                <ul class="list-disc list-inside space-y-1 mt-2 text-slate-700">
                    <li><strong>활동:</strong> Rock climbing (암벽등반).</li>
                    <li><strong>동기:</strong> Seeking new experience (새로운 경험 추구). 일상에 갇힌 느낌이라 다르고 흥미로운 것이 필요했음.</li>
                    <li><strong>즐거움:</strong> Physical and mental satisfaction (신체적/정신적 만족감). 정상 도달 시의 엄청난 성취감.</li>
                </ul>
            `,
            modelAnswer: "The last new hobby I tried was rock climbing. I decided to try it because I felt stuck in my daily routine and wanted a new, exciting challenge. What I enjoyed most was the mental and physical satisfaction it provided. Reaching the top of the wall gave me a tremendous sense of achievement and a healthy boost to my confidence."
            },
            "44": {
            day: "Day 44",
            title: "Community Engagement Research Interview (지역 사회 참여 연구 인터뷰)",
            prompt: "Thank you for joining this interview. I'd like to ask you some questions about community events in your area. First, what types of local events do you or people in your neighborhood typically attend? For example, do you enjoy sports competitions, charity events, or seasonal celebrations?",
            translation: "인터뷰에 참여해 주셔서 감사합니다. 귀하의 지역 내 커뮤니티 이벤트에 대해 몇 가지 질문을 드리고 싶습니다. 먼저, 당신이나 이웃 사람들이 일반적으로 참석하는 지역 행사의 유형은 무엇인가요? 예를 들어, 스포츠 경기, 자선 행사 또는 계절 축제를 즐기시나요?",
            outline: `
                <p class="font-bold text-hackers-700">★ Types of local events commonly attended (일반적으로 참석하는 지역 행사의 유형)</p>
                <ul class="list-disc list-inside space-y-1 mt-2 text-slate-700">
                    <li><strong>1. Local farmers' market (지역 농산물 직거래 장터):</strong>
                        <ul class="list-circle list-inside ml-5">
                            <li>ex) Saturday morning market in town square: residents buy fresh vegetables and homemade bread (토요일 아침 마을 광장 장터: 주민들이 신선한 채소와 수제 빵 구매)</li>
                        </ul>
                    </li>
                    <li><strong>2. Neighborhood cleanup day (동네 청소의 날):</strong>
                        <ul class="list-circle list-inside ml-5">
                            <li>ex) quarterly park cleanup event: volunteers pick up trash and plant flowers together (분기별 공원 청소 행사: 자원봉사자들이 함께 쓰레기를 줍고 꽃을 심음)</li>
                        </ul>
                    </li>
                </ul>
                `,
                modelAnswer: "In my neighborhood, people typically attend the local farmers' market held every Saturday morning in the town square. It is a great place to buy fresh vegetables and homemade bread while socializing with neighbors. Additionally, many residents participate in our neighborhood cleanup day, which happens quarterly. Volunteers work together to pick up trash in the local park and plant new flowers, which really strengthens our community spirit."
                }
                },
    writing: {
        "5": [
            { id: 1, wrong: "Sleep is most beneficial when it lasts seven to eight hours and uninterrupted.", correct: "Sleep is most beneficial when it lasts seven to eight hours and is uninterrupted.", desc: "and 뒤에 형용사구 'uninterrupted'가 완전한 문장 구조를 이룰 수 있도록, 동사 'is'를 추가해 병렬 구조를 완성해야 합니다.", korean: "수면은 7~8시간 지속되고 방해받지 않을 때 가장 이롭다." },
            { id: 2, wrong: "An IQ test is a common ways to determine a person's intelligence.", correct: "An IQ test is a common way to determine a person's intelligence.", desc: "주어 자리에 부정관사 'a'가 있으므로, 복수 명사인 'ways'를 단수 명사 'way'로 고쳐야 수의 일치가 맞습니다.", korean: "아이큐 검사는 사람의 지능을 알아내는 흔한 방법이다." },
            { id: 3, wrong: "The probability that a meteor will hit the earth is high unlikely.", correct: "The probability that a meteor will hit the earth is highly unlikely.", desc: "형용사인 'unlikely'를 수식하기 위해서는 부사인 'highly'가 필요합니다. 'high'는 형용사이므로 부적절합니다.", korean: "유성이 지구와 충돌할 확률은 매우 낮다." },
            { id: 4, wrong: "A lack of exercise coupled with a high-calorie diet can lead for obesity.", correct: "A lack of exercise coupled with a high-calorie diet can lead to obesity.", desc: "숙어구 'lead to + 명사'는 '~로 이어지다, 초래하다'를 뜻하며, 전치사 'for'가 아닌 'to'를 결합해야 합니다.", korean: "고칼로리 식단과 결합된 운동 부족은 비만을 초래할 수 있다." },
            { id: 5, wrong: "When food is fully digested by the small intestine, it absorbed into the blood.", correct: "When food is fully digested by the small intestine, it is absorbed into the blood.", desc: "음식물이 '흡수되는' 것이므로 수동태 구조를 이루어야 합니다. 따라서 동사 'is'가 추가된 'is absorbed'가 맞습니다.", korean: "음식물이 소장에서 완전히 소화되면, 그것은 혈액으로 습수된다." },
            { id: 6, wrong: "People generally tend to making assumptions about others.", correct: "People generally tend to make assumptions about others.", desc: "'tend to' 부정사 뒤에는 동사원형이 위치해야 합니다. 따라서 동명사형태인 'making'을 동사원형 'make'로 고칩니다.", korean: "사람들은 일반적으로 타인에 대해 지레짐작을 하는 경향이 있다." },
            { id: 7, wrong: "The possibility of time travel is controversial among scientist.", correct: "The possibility of time travel is controversial among scientists.", desc: "전치사 'among(~사이에)' 뒤에는 셀 수 있는 명사일 경우 반드시 복수 형태('scientists')가 와야 합니다.", korean: "시간 여행의 가능성은 과학자들 사이에서 논란이 많다." },
            { id: 8, wrong: "A minor cold can be fatally to someone with a weak immune system.", correct: "A minor cold can be fatal to someone with a weak immune system.", desc: "be동사 'can be' 뒤에 위치할 보어 역할로 형용사인 'fatal'이 와야 합니다. 부사인 'fatally'는 보어가 될 수 없습니다.", korean: "경미한 감기도 면역 체계가 약한 사람에게는 치명적일 수 있다." },
            { id: 9, wrong: "Deforestation have resulted in the extinction of many organisms.", correct: "Deforestation has resulted in the extinction of many organisms.", desc: "주어 'Deforestation(산림벌채)'은 3인칭 단수 취급하므로, 조동사를 복수 형태인 'have'에서 'has'로 고쳐야 합니다.", korean: "삼림 벌채는 많은 유기체들의 멸종을 초래해 왔다." },
            { id: 10, wrong: "Ancient civilizations considered the sun of a divine being.", correct: "Ancient civilizations considered the sun to be a divine being.", desc: "consider A to be B (혹은 to be 생략) 구조를 취하여 'A를 B라고 간주하다'라는 뜻이 되므로 전치사 'of'는 문법상 불필요하며 'to be'로 고쳐야 합니다.", korean: "고대 문명들은 태양을 신성한 존재로 여겼다." }
        ],
        "10": [
            { id: 1, wrong: "There is several theories about how massive pyramid stones were moved.", correct: "There are several theories about how massive pyramid stones were moved.", desc: "유도부사 구문 'There is/are' 뒤의 진주어가 복수인 'several theories'이므로 복수 동사인 'are'를 사용해야 합니다.", korean: "거대한 피라미드 돌들이 어떻게 이동되었는지에 대한 몇 가지 이론들이 존재한다." },
            { id: 2, wrong: "The lack of water in heavy populated areas can be devastating.", correct: "The lack of water in heavily populated areas can be devastating.", desc: "과거분사 형용사인 'populated'를 앞에서 수식하여 '인구가 밀집된' 상태를 말하려면 부사인 'heavily'가 사용되어야 합니다.", korean: "인구가 조밀한 지역에서의 물 부족은 대단히 파괴적일 수 있다." },
            { id: 3, wrong: "Citizens were arbitrarily detained and questioning by the regime's military.", correct: "Citizens were arbitrarily detained and questioned by the regime's military.", desc: "were에 걸리는 수동태 과거분사구 'detained'와 'questioned'가 등위접속사 'and'로 병렬 일치를 이루어야 하므로 'questioned'가 정답입니다.", korean: "시민들은 군부에 의해 임의로 구금되고 심문을 받았다." },
            { id: 4, wrong: "Eagles nest high on cliffs that are accessible to few predator.", correct: "Eagles nest high on cliffs that are accessible to few predators.", desc: "수량 형용사 'few'는 복수 가산 명사를 꾸미므로 'predators' 복수 형태로 수 일치를 맞춥니다.", korean: "독수리는 포식자가 거의 접근할 수 없는 절벽 높은 곳에 둥지를 튼다." },
            { id: 5, wrong: "The legislators worked all night to solidifying the details of the new bill.", correct: "The legislators worked all night to solidify the details of the new bill.", desc: "목적을 나타내는 to부정사 구문 'to + 동사원형'이므로 'solidifying'을 동사원형 'solidify'로 교정합니다.", korean: "입법가들은 새 법안의 세부 사항들을 구체화하기 위해 밤새 일했다." },
            { id: 6, wrong: "The person with that I had an appointment is a potential client.", correct: "The person with whom I had an appointment is a potential client.", desc: "전치사 'with' 뒤에는 관계대명사 'that'을 이끌 수 없습니다. 선행사가 사람이므로 목적격 관계대명사 'whom'이 적합합니다.", korean: "내가 약속을 가졌던 그 사람은 잠재적 고객이다." },
            { id: 7, wrong: "India launched its first satellite into orbit for July of 1980.", correct: "India launched its first satellite into orbit in July of 1980.", desc: "특정 월(Month)이나 연도(Year) 앞에 쓰는 알맞은 시간 전치사는 'in'입니다.", korean: "인도는 1980년 7월에 최초의 위성을 궤도에 쏘아 올렸다." },
            { id: 8, wrong: "During World War II, many cities were subject in sporadic bombing raids.", correct: "During World War II, many cities were subject to sporadic bombing raids.", desc: "'~에 노출되기 쉽다, 지배를 받다' 라는 표현은 형용사구 관용어로 'be subject to + 명사'를 사용합니다.", korean: "2차 세계 대전 중 많은 도시들이 산발적인 폭격의 대상이 되었다." },
            { id: 9, wrong: "After developed the polio vaccine, Jonas Salk retired.", correct: "After developing the polio vaccine, Jonas Salk retired.", desc: "전치사 'After' 뒤에 동명사가 오거나, 분사구문 형태로 능동적 행위자임을 밝혀 'developing'으로 써야 주절 주어와 호응합니다.", korean: "소아마비 백신을 개발한 후, 조나스 소크는 은퇴했다." },
            { id: 10, wrong: "Never we have seen her sing a song.", correct: "Never have we seen her sing a song.", desc: "부정어구 'Never'가 문두로 강조 진출하면서 주어와 조동사가 도치(Inversion)되어야 하므로 'have we'가 올바른 배열입니다.", korean: "우리는 그녀가 노래 부르는 것을 전혀 본 적이 없다." }
        ],
        "15": [
            { id: 1, wrong: "This year's turnout exceeded last year's by nearly double.", correct: "This year's turnout exceeds last year's by nearly double.", desc: "현재의 대비 상태나 통계를 보편적으로 묘사할 때 주어에 따른 동사 형태를 일치시킵니다.", korean: "올해 참가자 수는 지난 해를 거의 두 배 차이로 넘어선다." },
            { id: 2, wrong: "New initiatives proposed to curtail the company's falling sales last year.", correct: "New initiatives were proposed to curtail the company's falling sales last year.", desc: "계획안이 스스로를 제안할 수 없으므로, 수동태 시제이자 작년 시점을 지칭하는 'were proposed'가 적절합니다.", korean: "작년 회사의 하락하는 매출을 억제하기 위해 새로운 계획안들이 제안되었다." },
            { id: 3, wrong: "Tears are secreting by an organ under the upper eyelid.", correct: "Tears are secreted by an organ under the upper eyelid.", desc: "눈물은 기관에 의해 분비되는 수동적 동작을 받으므로 현재진행형 수동이 아닌 단순 수동태 'are secreted'가 되어야 합니다.", korean: "눈물은 윗눈꺼풀 아래에 있는 한 기관에 의해 분비된다." },
            { id: 4, wrong: "The country has embarked on a program to make it resources sustainable.", correct: "The country has embarked on a program to make its resources sustainable.", desc: "명사 'resources'를 꾸미기 위해서는 대명사 목적격 'it'이 아닌 소유격 대명사 'its'를 지정해 주어야 합니다.", korean: "그 국가는 자국의 자원들을 지속 가능하도록 만들기 위해 프로그램을 착수했다." },
            { id: 5, wrong: "Human activity such as deforestation are destructive to natural habitats.", correct: "Human activity such as deforestation is destructive to natural habitats.", desc: "주어부의 핵은 단수 명사인 'Human activity'이므로 수식구 'such as~'와 상관없이 단수 동사 'is'를 주어야 합니다.", korean: "삼림 벌채와 같은 인간의 활동은 자연 서식지에 파괴적이다." },
            { id: 6, wrong: "The health examination is mandatory for each employees over 50 years of age.", correct: "The health examination is mandatory for all employees over 50 years of age.", desc: "복수명사 'employees' 앞에는 'each'를 사용할 수 없으며, 의미상 전체를 아우르는 'all'이나 혹은 'each employee'의 단수 처리가 요구됩니다. 여기선 문맥상 all이 자연스럽습니다.", korean: "50세 이상의 모든 직원들에게 건강 검진은 의무적이다." },
            { id: 7, wrong: "The measure is intended to benefiting low-income families.", correct: "The measure is intended to benefit low-income families.", desc: "'be intended to + 동사원형' 구문으로 '~을 하려는 의도가 있다'를 의미하므로, 동명사 'benefiting'을 원형 'benefit'으로 교정합니다.", korean: "해당 조치는 저소득 가구에 혜택을 주기 위한 목적을 갖는다." },
            { id: 8, wrong: "One of the most critical issues facing the city are contaminated drinking water.", correct: "One of the most critical issues facing the city is contaminated drinking water.", desc: "'One of + 복수명사' 구문의 실질적 핵심 주어는 'One(하나)'이므로 언제나 단수 동사 'is'로 조율합니다.", korean: "도시가 직면한 가장 중요한 문제 중 하나는 오염된 식수이다." },
            { id: 9, wrong: "As the temperatures in the area rose, the glacier began to recede and shrinks.", correct: "As the temperatures in the area rose, the glacier began to recede and shrink.", desc: "to 부정사에 함께 걸리는 동사 'recede'와 'shrink'는 병렬 상태여야 하므로, 3인칭 어미 's'를 제외한 원형 'shrink'가 요구됩니다.", korean: "지역 기온이 상승하면서 빙하가 물러나고 수축하기 시작했다." },
            { id: 10, wrong: "As the river flows, it washes away soil and deposit it in other places.", correct: "As the river flows, it washes away soil and deposits it in other places.", desc: "주절 주어 'it'에 공유되는 동사 'washes'와 'deposits'의 단수 현재 일치가 유지되어야 합니다.", korean: "강물이 흐르면서 흙을 쓸어가고 그것을 다른 곳에 퇴적시킨다." }
        ],
        "20": [
            {
                id: 1,
                context: "• Why was the professor looking at the grade book?",
                wrong: "He to check / needed / the average score / was / what",
                correct: "He needed to check what the average score was.",
                hint_ko: "그는 평균 점수가 무엇인지 확인해야 했다.",
                tokens: ["needed", "to check", "what", "the average score", "was"]
            },
            {
                id: 2,
                context: "• Are we able to use the main gym floor today?",
                wrong: "The fitness center some urgent repairs / is / currently / shut / for",
                correct: "The fitness center is currently shut for some urgent repairs.",
                hint_ko: "체육관 센터는 긴급 수리를 위해 현재 폐쇄 상태이다.",
                tokens: ["is", "currently", "shut", "for", "some urgent repairs"]
            },
            {
                id: 3,
                context: "That soccer match last night was thrilling.\n• How can we check when the next game is scheduled?",
                wrong: "check / can / is scheduled / we / when / the next game",
                correct: "How can we check when the next game is scheduled?",
                hint_ko: "다음 경기가 언제 예정되어 있는지 우리가 어떻게 확인할 수 있을까?",
                tokens: ["can", "we", "check", "when", "the next game", "is scheduled"]
            },
            {
                id: 4,
                context: "What do you think about the new office?",
                wrong: "I / in / to / find / be / small / the meeting room / this building",
                correct: "I find the meeting room in this building to be small.",
                hint_ko: "나는 이 건물에 있는 회의실이 작다고 생각한다.",
                tokens: ["I", "find", "the meeting room", "in this building", "to be", "small"]
            },
            {
                id: 5,
                context: "I don't understand why work has been called off on Friday.",
                wrong: "Didn't declared / you / that / it / hear / was / a holiday?",
                correct: "Didn't you hear that it was declared a holiday?",
                hint_ko: "금요일이 공휴일로 선포되었다는 사실을 듣지 못했나요?",
                tokens: ["Didn't", "you", "hear", "that", "it", "was", "declared", "a holiday"]
            }
        ],
        "25": [
            {
                id: 1,
                context: "• Did you manage to catch the bus?\n• Sadly, ________.",
                wrong: "failed / arriving / to arrive / I / at the station / on time",
                correct: "I failed to arrive at the station on time",
                hint_ko: "슬프게도, 나는 제시간에 정류장에 도착하지 못했다.",
                tokens: ["I", "failed", "to arrive", "at the station", "on time"]
            },
            {
                id: 2,
                context: "• How long do product deliveries take?\n• We ________ after ordering.",
                wrong: "five days / require / all items / normally / to ship",
                correct: "normally require five days to ship all items",
                hint_ko: "우리는 주문 후 모든 품목을 배송하는 데 보통 5일이 걸린다.",
                tokens: ["normally", "require", "five days", "to ship", "all items"]
            },
            {
                id: 3,
                context: "• I'm planning a trip to Europe this summer.\n• ________ visiting on this trip?",
                wrong: "thinking / are / of / countries / which / you",
                correct: "Which countries are you thinking of",
                hint_ko: "이번 여행에서 어떤 나라들을 방문할 생각인가요?",
                tokens: ["Which", "countries", "are", "you", "thinking", "of"]
            },
            {
                id: 4,
                context: "• Jane seemed to have some doubts regarding the new proposal.\n• ________ it?",
                wrong: "did / she / have / what / concerns / about",
                correct: "What concerns did she have about",
                hint_ko: "그녀는 그것에 대해 어떤 우려를 가졌습니까?",
                tokens: ["What", "concerns", "did", "she", "have", "about"]
            },
            {
                id: 5,
                context: "• We have been working on this report for five hours straight.\n• ________.",
                wrong: "take / about / it's / we / time / a break / took",
                correct: "It's about time we took a break",
                hint_ko: "이제 우리 휴식을 취해야 할 시간이다.",
                tokens: ["It's", "about", "time", "we", "took", "a break"]
            }
        ],
        "30": [
            {
                id: 1,
                context: "• Could I submit the report by email?\n• Yes, but ________.",
                wrong: "send / be / not / to send / careful / the wrong file",
                correct: "be careful not to send the wrong file",
                hint_ko: "잘못된 파일을 보내지 않도록 주의하세요.",
                tokens: ["be", "careful", "not", "to send", "the wrong file"]
            },
            {
                id: 2,
                context: "• How do you usually spend your time on the subway?\n• I ________ while taking the subway.",
                wrong: "taking / read / books / often / the subway / I",
                correct: "often read books",
                hint_ko: "나는 지하철을 타는 동안 종종 책을 읽는다.",
                tokens: ["I", "often", "read", "books"]
            },
            {
                id: 3,
                context: "• Was that the hiring manager that just called you?\n• Yes, she ________.",
                wrong: "begin / wanted / to learn / when / could / working / I",
                correct: "wanted to learn when I could begin working",
                hint_ko: "그녀는 내가 언제 일을 시작할 수 있는지 알고 싶어 했다.",
                tokens: ["wanted", "to learn", "when", "I", "could", "begin", "working"]
            },
            {
                id: 4,
                context: "• We should try that popular Italian restaurant.\n• Do ________ somewhere else?",
                wrong: "mind / if / eat / somewhere / you / we",
                correct: "you mind if we eat",
                hint_ko: "우리가 다른 곳에서 먹어도 괜찮을까요?",
                tokens: ["you", "mind", "if", "we", "eat"]
            },
            {
                id: 5,
                context: "• I have to handle many phone calls at my job every day.\n• Are ________?",
                wrong: "used / are / deal / you / angry customers / with / dealing",
                correct: "you used to dealing with angry customers",
                hint_ko: "당신은 화난 고객들을 응대하는 데 익숙합니까?",
                tokens: ["you", "used", "to", "dealing", "with", "angry customers"]
            }
        ],
        "35": {
            day: "Day 35",
            topic: "Summer Internship Email (여름 인턴십 문의 이메일)",
            prompt: "You are interested in applying for your university's summer internship program. You would like to get more information about the program, so you plan to contact the internship coordinator, Mr. Johnson, to ask for details. Write an email to Mr. Johnson explaining why you are interested, requesting more details about the process, and thanking him for his time.",
            translation: "당신은 대학의 여름 인턴십 프로그램에 지원하는 데 관심이 있습니다. 프로그램에 대한 더 많은 정보를 얻고 싶어서, 인턴십 코디네이터인 Mr. Johnson에게 세부 사항을 문의하는 이메일을 작성할 계획입니다. 왜 관심이 있는지 설명하고, 과정에 대한 상세 정보를 요청하며, 그의 시간과 도움에 감사를 표하는 이메일을 작성하세요.",
            outline: `
                <p class="font-bold text-hackers-700">★ 이메일 작성 가이드라인</p>
                <ul class="list-disc list-inside space-y-1 mt-2 text-slate-700">
                    <li><strong>도입부:</strong> 인턴십 프로그램에 대한 관심 표명 및 실무 경험 습득 희망.</li>
                    <li><strong>본문:</strong> 지원 과정, 자격 요건, 타임라인, 가능한 포지션 등에 대한 구체적 정보 요청.</li>
                    <li><strong>맺음말:</strong> 답변에 대한 사전 감사 인사 및 마무리.</li>
                </ul>
            `,
            modelAnswer: "Dear Mr. Johnson,\n\nI am writing to express my strong interest in the university's summer internship program. I believe this program would be an excellent opportunity for me to gain professional experience and apply the knowledge I have acquired in my classes to real-world situations.\n\nCould you please provide more details regarding the application process and the specific requirements for candidates? Additionally, I would appreciate information about the application timeline and the types of positions currently available.\n\nThank you very much for your time and assistance. I look forward to hearing from you soon.\n\nSincerely,\n[Your Name]"
        },
        "40": {
            day: "Day 40",
            topic: "University Meal Plan Email (대학 식사 플랜 관련 이메일)",
            prompt: "Your friend, Sarah, is considering purchasing a university meal plan for next semester. Since you have been using the meal plan for a year, she wants to hear your thoughts about it. Write an email to Sarah sharing what you like about the plan, describing some drawbacks, and suggesting tips for getting the best value.",
            translation: "당신의 친구 Sarah가 다음 학기에 대학 식사 플랜 구매를 고려하고 있습니다. 당신은 1년 동안 식사 플랜을 사용해 왔기 때문에, 그녀는 당신의 생각을 듣고 싶어합니다. Sarah에게 이메일을 작성하여 좋아하는 점, 단점, 그리고 최고의 가치를 얻기 위한 팁을 공유하세요.",
            outline: `
                <p class="font-bold text-hackers-700">★ 이메일 구성 가이드라인</p>
                <ul class="list-disc list-inside space-y-1 mt-2 text-slate-700">
                    <li><strong>장점:</strong> Convenient and time-saving; variety of food options. (편리함, 시간 절약, 다양한 메뉴)</li>
                    <li><strong>단점:</strong> Limited meal hours; repetitive menu; early closing of dining halls. (제한된 시간, 반복적 메뉴, 조기 폐점)</li>
                    <li><strong>팁:</strong> Check meal times in advance; supplement with healthy snacks in your room. (식사 시간 미리 확인, 간식 비축)</li>
                </ul>
            `,
            modelAnswer: "Hi Sarah,\n\nIt's great to hear you're considering the university meal plan! After using it for a year, I'd say it's definitely convenient and saves a lot of time since you don't have to cook or shop. There's also a good variety of options to choose from every day.\n\nHowever, there are a few drawbacks. The dining hours can be quite restrictive, and the menu sometimes feels repetitive. Also, some halls close early, which can be tricky if you have late classes.\n\nMy best tip is to check the meal schedules in advance and keep some healthy snacks like fruit or protein bars in your room as a backup. Overall, I'd recommend it for the convenience alone!\n\nBest,\n[Your Name]"
        },
        "40_scramble": [
            {
                id: 1,
                context: "효과적인 시간 관리는 빠르고 복잡한 현대 사회에서 결정적이다.",
                wrong: "effective / time management / crucial / fast-paced / in a / is / society",
                correct: "Effective time management is crucial in a fast-paced society.",
                hint_ko: "효과적인 시간 관리는 빠르고 복잡한 현대 사회에서 결정적이다.",
                tokens: ["Effective", "time management", "is", "crucial", "in a", "fast-paced", "society"]
            },
            {
                id: 2,
                context: "과학자들은 우주 탐험은 여전히 많은 미스터리를 간직하고 있으며 의학적 발전의 기회를 제공한다고 주장한다.",
                wrong: "argue / exploration / mystery / hold / advancement / scientists / that / space / and / medical",
                correct: "Scientists argue that space exploration holds many mysteries and medical advancement.",
                hint_ko: "과학자들은 우주 탐험이 많은 미스터리와 의학적 발전을 품고 있다고 주장한다.",
                tokens: ["Scientists", "argue", "that", "space", "exploration", "holds", "many", "mysteries", "and", "medical", "advancement"]
            },
            {
                id: 3,
                context: "태양 에너지는 재생 가능한 에너지원으로서 탄소 배출량을 획기적으로 줄이는 데 도움이 된다.",
                wrong: "renewable / energy source / carbon emissions / significantly / reduce / solar energy / as a / helps",
                correct: "Solar energy helps significantly reduce carbon emissions as a renewable energy source.",
                hint_ko: "태양 에너지는 재생 가능한 에너지원으로서 탄소 배출량을 획기적으로 줄이는 데 도움이 된다.",
                tokens: ["Solar energy", "helps", "significantly", "reduce", "carbon emissions", "as a", "renewable", "energy source"]
            },
            {
                id: 4,
                context: "추가로, 학교 폭력을 줄이기 위한 강력한 법적 조치가 도입되어야 한다고 생각한다.",
                wrong: "additionally / measure / implement / violence / I / should be / that / strong legal / to reduce school / think",
                correct: "Additionally, I think that strong legal measures should be implemented to reduce school violence.",
                hint_ko: "추가로, 학교 폭력을 줄이기 위한 강력한 법적 조치가 도입되어야 한다고 생각한다.",
                tokens: ["Additionally,", "I", "think", "that", "strong legal", "measures", "should be", "implemented", "to reduce school", "violence"]
            },
            {
                id: 5,
                context: "연구 결과는 학생들의 참여도가 높을수록 학습 결과가 향상된다는 것을 보여준다.",
                wrong: "turn out / engagement / outcome / enhance / the higher / student / is / the better / learning / the",
                correct: "It turned out that the higher the student engagement is, the better the learning outcome.",
                hint_ko: "학생들의 참여도가 높을수록 학습 결과가 더 좋아지는 것으로 나타났다.",
                tokens: ["It", "turned out", "that", "the higher", "the student", "engagement", "is,", "the better", "the", "learning", "outcome"]
            },
            {
                id: 6,
                context: "전문가들은 과도한 SNS 사용은 정신 건강에 해로울 수 있으며 중독의 위험이 있다고 주장한다.",
                wrong: "insist / detrimental / addiction / experts / excessive SNS use / can be / to mental health / risk / of / and",
                correct: "Experts insist that excessive SNS use can be detrimental to mental health and carry risk of addiction.",
                hint_ko: "전문가들은 과도한 SNS 사용이 정신 건강에 해로울 수 있고 중독의 위험을 수반한다고 주장한다.",
                tokens: ["Experts", "insist", "that", "excessive SNS use", "can be", "detrimental", "to mental health", "and", "carry", "risk", "of", "addiction"]
            },
            {
                id: 7,
                context: "전통 유산의 보존은 미래 세대에게 문화적 정체성을 심어주는 데 결정적이다.",
                wrong: "preservation / identity / foster / crucial / is / of traditional heritage / for / cultural / future generations",
                correct: "Preservation of traditional heritage is crucial for fostering cultural identity in future generations.",
                hint_ko: "전통 유산의 보존은 미래 세대에게 문화적 정체성을 심어주는 데 결정적이다.",
                tokens: ["Preservation", "of traditional heritage", "is", "crucial", "for", "fostering", "cultural", "identity", "in", "future generations"]
            },
            {
                id: 8,
                context: "현대 기술의 발전은 인간의 생활 방식을 근본적으로 변화시켰다.",
                wrong: "technology / human / lifestyle / fundamentally / transformed / advancement / of modern / has",
                correct: "Advancement of modern technology has fundamentally transformed human lifestyle.",
                hint_ko: "현대 기술의 발전은 인간의 생활 방식을 근본적으로 변화시켰다.",
                tokens: ["Advancement", "of modern technology", "has", "fundamentally", "transformed", "human", "lifestyle"]
            },
            {
                id: 9,
                context: "도시화는 농촌 지역의 인구 감소와 경제적 불균형을 초래했다.",
                wrong: "urbanization / economic / depopulation / in rural areas / resulted in / and / imbalance",
                correct: "Urbanization resulted in depopulation in rural areas and economic imbalance.",
                hint_ko: "도시화는 농촌 지역의 인구 감소와 경제적 불균형을 초래했다.",
                tokens: ["Urbanization", "resulted in", "depopulation", "in rural areas", "and", "economic", "imbalance"]
            },
            {
                id: 10,
                context: "환경 보호를 위한 국제적인 협력은 지구 온난화를 막는 데 필수적이다.",
                wrong: "international / environmental / essential / global warming / to prevent / protection / is / cooperation / for",
                correct: "International cooperation for environmental protection is essential to prevent global warming.",
                hint_ko: "환경 보호를 위한 국제적인 협력은 지구 온난화를 막는 데 필수적이다.",
                tokens: ["International cooperation", "for environmental protection", "is", "essential", "to prevent", "global warming"]
            }
        ],
        "45": {
            day: "Day 45",
            topic: "Borrowed Camera Lens Problem (빌린 카메라의 렌즈에 문제가 있음)",
            prompt: "You borrowed a camera from your neighbor, Sarah, but the lens got scratched. You need to contact Sarah and explain the situation. Write an email to Sarah explaining what happened, apologizing for the incident, and describing how you plan to solve the problem (e.g., repairing or replacing it).",
            translation: "당신은 이웃 Sarah에게 카메라를 빌렸는데, 렌즈에 스크래치가 생겼습니다. Sarah에게 연락하여 상황을 설명해야 합니다. Sarah에게 이메일을 작성하여 무슨 일이 일어났는지 설명하고, 사건에 대해 사과하며, 문제를 어떻게 해결할 계획인지(예: 수리 또는 교체) 설명하세요.",
            outline: `
                <p class="font-bold text-hackers-700">★ 이메일 구성 가이드라인</p>
                <ul class="list-disc list-inside space-y-1 mt-2 text-slate-700">
                    <li><strong>초기 사고:</strong> accidentally scratched the lens → feel absolutely terrible (실수로 렌즈에 스크래치가 생김 → 정말 미안함)</li>
                    <li><strong>사건 경위:</strong> taking photos at the beach & dropped the lens cap → sand got on the lens and scratched it when I tried to wipe it off (해변에서 사진을 찍는데 렌즈 캡을 떨어뜨림 → 렌즈에 모래가 묻었고 그것을 닦아내려고 할 때 스크래치가 생김)</li>
                    <li><strong>해결 방안:</strong> plan to take it to authorized service center to see if they can repair or replace the lens; if not → will buy you a new camera (렌즈를 수리하거나 교체할 수 있는지 알아보기 위해 서비스 센터에 가져갈 예정; 안 된다면 새 카메라를 사주겠음)</li>
                </ul>
            `,
            modelAnswer: "Hi Sarah,\n\nI am writing to apologize for something that happened to the camera I borrowed from you. While I was taking photos at the beach yesterday, I accidentally dropped the lens cap. Unfortunately, some sand got onto the lens, and when I tried to wipe it off, it scratched the glass. I feel absolutely terrible about this.\n\nI plan to take the camera to an authorized service center tomorrow to see if they can repair or replace the lens. If it cannot be fixed, I will certainly buy you a brand new camera to replace it.\n\nI am so sorry for the inconvenience and the damage to your equipment. I'll let you know as soon as I have an update from the repair shop.\n\nBest,\nSarah"
        },
        "45_scramble": [
            {
                id: 1,
                context: "과학자들은 우주 탐사가 상당한 장기적인 혜택을 준다고 주장한다.",
                wrong: "argue / that / exploration / long-term / space / significant / benefits / provides / scientists",
                correct: "Scientists argue that space exploration provides significant long-term benefits.",
                hint_ko: "과학자들은 우주 탐사가 상당한 장기적인 혜택을 제공한다고 주장한다.",
                tokens: ["Scientists", "argue", "that", "space", "exploration", "provides", "significant", "long-term", "benefits"]
            },
            {
                id: 2,
                context: "공중 보건을 증진하기 위해서는 식단 규제가 필요하다.",
                wrong: "necessary / dietary / to promote / health / regulations / are / public",
                correct: "Dietary regulations are necessary to promote public health.",
                hint_ko: "공중 보건을 증진하기 위해서는 식단 규제가 필요하다.",
                tokens: ["Dietary", "regulations", "are", "necessary", "to", "promote", "public", "health"]
            },
            {
                id: 3,
                context: "일과 삶의 균형은 업무 요구 사항을 강조하기 때문에 필수적이다.",
                wrong: "essential / work-life balance / highlights / because / work / is / demands / it",
                correct: "Work-life balance is essential because it highlights work demands.",
                hint_ko: "일과 삶의 균형은 업무 요구 사항을 강조하기 때문에 필수적이다.",
                tokens: ["Work-life", "balance", "is", "essential", "because", "it", "highlights", "work", "demands"]
            },
            {
                id: 4,
                context: "인구 감소는 사회적 안정에 위협이 된다.",
                wrong: "threat / population / poses / social / to / a / declining / stability",
                correct: "Declining population poses a threat to social stability.",
                hint_ko: "인구 감소는 사회적 안정에 위협을 가한다.",
                tokens: ["Declining", "population", "poses", "a", "threat", "to", "social", "stability"]
            },
            {
                id: 5,
                context: "로마 문명의 붕괴는 사회 정치적 요인들의 결합이었다.",
                wrong: "collapse / of / sociopolitical / was / Roman / factors / a / civilization / the / combination",
                correct: "The collapse of the Roman civilization was a combination of sociopolitical factors.",
                hint_ko: "로마 문명의 붕괴는 사회 정치적 요인들의 결합이었다.",
                tokens: ["The", "collapse", "of", "the", "Roman", "civilization", "was", "a", "combination", "of", "sociopolitical", "factors"]
            },
            {
                id: 6,
                context: "암각화는 그 부족이 고대 역사를 이해하는 데 도움이 되었음을 나타낸다.",
                wrong: "indicate / petroglyphs / helpful / understanding / that / was / the / in / tribe / ancient history",
                correct: "Petroglyphs indicate that the tribe was helpful in understanding ancient history.",
                hint_ko: "암각화는 그 부족이 고대 역사를 이해하는 데 도움이 되었음을 보여준다.",
                tokens: ["Petroglyphs", "indicate", "that", "the", "tribe", "was", "helpful", "in", "understanding", "ancient history"]
            },
            {
                id: 7,
                context: "파충류는 전염병에 취약하다.",
                wrong: "vulnerable / reptiles / contagious / to / are / diseases",
                correct: "Reptiles are vulnerable to contagious diseases.",
                hint_ko: "파충류는 전염병에 취약하다.",
                tokens: ["Reptiles", "are", "vulnerable", "to", "contagious", "diseases"]
            },
            {
                id: 8,
                context: "지속적인 논쟁으로 인해 지적 불꽃이 일어났다.",
                wrong: "long-standing / by / sparked / intellectual / debate / was / spark / the",
                correct: "The intellectual spark was sparked by the long-standing debate.",
                hint_ko: "지적 불꽃은 오래된 논쟁에 의해 일어났다.",
                tokens: ["The", "intellectual", "spark", "was", "sparked", "by", "the", "long-standing", "debate"]
            }
        ]
    }
};