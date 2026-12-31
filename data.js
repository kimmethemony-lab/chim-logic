/* 억지 설득기 · AI 훈수 차단소 — 콘텐츠 데이터
 * 오리지널 팬메이드 패러디. 실제 인물 사진/음성/로고/제휴 없음.
 * 모든 문장은 이 게임을 위해 새로 쓴 오리지널 개소리입니다. */
(function () {
  'use strict';

  var choiceMeta = {
    normal: {
      key: 'normal',
      num: 1,
      label: '정석',
      title: '정석대로 말한다',
      sub: '평범하고 논리적으로',
      short: '정석'
    },
    aggressive: {
      key: 'aggressive',
      num: 2,
      label: '빡침 직구',
      title: '빡쳐서 직구 던진다',
      sub: '화를 참지 못하고',
      short: '빡침 직구'
    },
    calm: {
      key: 'calm',
      num: 3,
      label: '초월 평정',
      title: '초월해서 받아친다',
      sub: '이미 마음을 비운 상태',
      short: '초월 평정'
    }
  };

  var dilemmas = [
    {
      id: 1,
      tag: '일상 억지',
      q: '전자레인지에 1초 덜 돌린 컵라면도 라면인가?',
      retorts: {
        normal: { text: '1초 덜 돌렸으면 영양성분표도 1초분만 계산해야지. 라면의 자격은 3분에서 시작되는 거다. 이해가 안 되는데?', face: 'smug', gain: 14, shake: 1 },
        aggressive: { text: '화내봐야 전자레인지는 반응 안 해요. 경고 1회 드립니다. 1초 때문에 인생을 태우지 마시고 그냥 물에 불려 드세요.', face: 'furious', gain: 17, shake: 2 },
        calm: { text: '조리법 무시한 건데도 초월하셨네. 오히려 좋아! 1초 덜 익은 면발은 중간에 씹히는 현미 라면이 되는 겁니다.', face: 'broken', gain: 15, shake: 1 }
      }
    },
    {
      id: 2,
      tag: '일상 억지',
      q: '엘리베이터 닫힘 버튼은 진짜로 닫히는가, 아니면 심리 안정제인가?',
      retorts: {
        normal: { text: '버튼을 누르는 순간 엘리베이터는 수리적 기대값에 따라 닫히는 겁니다. 님 클릭은 확률을 0.3% 올렸을 뿐이에요. 관통했네요.', face: 'nodding', gain: 13, shake: 1 },
        aggressive: { text: '그렇게 기다렸으면 계단을 다 내려갔겠네. 버튼은 안 닫히고 님만 화가 난 채로 문 앞에 서 있는 거예요. 진심으로 안타깝습니다.', face: 'smug', gain: 18, shake: 2 },
        calm: { text: '심리 안정제라니 좋은 치료법 찾으셨네. 버튼 누르는 그 0.5초가 오늘의 명상 시간입니다. 내려 드세요.', face: 'nodding', gain: 14, shake: 1 }
      }
    },
    {
      id: 3,
      tag: '인간관계 억지',
      q: '친구 대신 낸 주차비 1,500원, 3년 뒤 복리로 받아야 하나?',
      retorts: {
        normal: { text: '3년 뒤 복리로 받는 건 지나치게 정직한 계산이에요. 기회비용과 3년간 마음에 걸린 이자까지 합치면 그쪽 파산입니다. 빚이야.', face: 'smug', gain: 15, shake: 1 },
        aggressive: { text: '1,500원으로 이렇게까지 열 받는 거 보면 그동안 감정 이자가 무서웠던 거예요. 화내지 말고 다음에 밥 사 달라고 하세요.', face: 'shocked', gain: 16, shake: 2 },
        calm: { text: '초월해서 그냥 받지 마세요. 오히려 좋아! 그 1,500원은 친구의 품격을 사는 데 쓴 거예요. 아껴 둬야지.', face: 'broken', gain: 17, shake: 1 }
      }
    },
    {
      id: 4,
      tag: '인간관계 억지',
      q: '하품을 참으면 머릿속에 저장돼서 나중에 몰아 나오는가?',
      retorts: {
        normal: { text: '하품은 뇌가 뜨거워지지 않게 식히는 냉각수인데 참으면 고장 난다고? 그럼 하품 통은 그냥 쓰레기통이죠. 분리수거 하세요.', face: 'nodding', gain: 14, shake: 1 },
        aggressive: { text: '참으라고 화내봤자 옆 사람이 따라 하는 하품은 못 막아요. 하품의 전염력은 이미 통신사급입니다.', face: 'smug', gain: 15, shake: 2 },
        calm: { text: '나중에 몰아 나온다는 설정 너무 멋있어요. 하품 저축 은행 세워서 만기일에 3연타로 갚아요. 이자 안 붙는 게 다행.', face: 'broken', gain: 16, shake: 1 }
      }
    },
    {
      id: 5,
      tag: '먹방 억지',
      q: '치킨은 왜 시킬 때는 많아 보이는데 다 먹고 나면 사라지는가?',
      retorts: {
        normal: { text: '상자를 열 때 많아 보이고 다 먹고 나면 사라지는 게 아니라 님이 먹어버린 거예요. 통계청에 문의하세요.', face: 'smug', gain: 12, shake: 1 },
        aggressive: { text: '님이 다 먹어놓고 치킨을 탓하고 있네요. 뼈만 남은 걸 보면 만족의 증거인데 왜 분노하시나요.', face: 'furious', gain: 15, shake: 2 },
        calm: { text: '오히려 좋아! 기억 속 치킨은 항상 푸짐하니까. 이게 진리입니다. 다음 치킨은 더 크게 시키는 걸로.', face: 'nodding', gain: 14, shake: 1 }
      }
    },
    {
      id: 6,
      tag: '먹방 억지',
      q: '라면 2개 끓일 때 스프 2개 다 넣는 건 배신인가 원칙인가?',
      retorts: {
        normal: { text: '스프 1개만 넣으면 그건 라면이 아니라 라면 따라 하는 맑은 국이에요. 원칙 같으면서도 배신이라는 이유를 여쭤봐도 될까요?', face: 'smug', gain: 13, shake: 1 },
        aggressive: { text: '스프 2개로 화내지 마세요. 물 500ml 아껴서 싱겁게 먹는 게 더 큰 배신입니다. 1초만 생각해봐요.', face: 'shocked', gain: 15, shake: 2 },
        calm: { text: '나트륨이 걱정되면 면만 두 개 넣고 스프는 1.5개만! 그러면 어떻게든 되려나요? 안 돼요. 라면은 2개일 때 완성입니다.', face: 'broken', gain: 16, shake: 1 }
      }
    },
    {
      id: 7,
      tag: '방송 억지',
      q: '남들이 다 아는 아재개그를 나만 모르면 그건 정보 비대칭인가?',
      retorts: {
        normal: { text: '아재개그는 정보가 아니라 전염이라서 아는 순간 후회해요. 모르는 건 축복입니다. 그래도 모르시면 그냥 웃어 넘겨요.', face: 'nodding', gain: 12, shake: 1 },
        aggressive: { text: '모른다고 화내는 순간 아재개그에 승리해줄 뻔했네요. 침하하하만 남기고 가세요.', face: 'smug', gain: 14, shake: 1 },
        calm: { text: '모르면 모르는 채로 사시면 돼요. 근데 이제 그 사람이 진지한 얼굴로 또 냅니다. 이제 님이 모를 차례다.', face: 'shocked', gain: 16, shake: 2 }
      }
    },
    {
      id: 8,
      tag: '일상 억지',
      q: '선풍기 틀고 자면 죽는다면, 에어컨 틀고 자면 억울하게 죽는 건가?',
      retorts: {
        normal: { text: '선풍기로 죽는 건 옛날 인터넷 기억이에요. 에어컨을 켜고 잤다가 억울하게 죽는 건 전기요금 고지서를 보고 충격사하는 겁니다.', face: 'nodding', gain: 14, shake: 1 },
        aggressive: { text: '에어컨 틀고 자다가 전기요금 보고 놀라서 깨는 거지 죽지는 않아요. 경고 1회 드립니다. 다시 태어나세요.', face: 'furious', gain: 17, shake: 2 },
        calm: { text: '에어컨 앞에 바로 누우면 아, 그건 그냥 받아들이세요. 오히려 좋아! 추위에 대한 면역이 생깁니다.', face: 'broken', gain: 15, shake: 1 }
      }
    },
    {
      id: 9,
      tag: '일상 억지',
      q: '냉장고 문 열고 10초 고민하면 그 사이 김치가 발효되는가?',
      retorts: {
        normal: { text: '문 열고 10초 고민하면 냉기가 밖으로 나가요. 김치가 발효되는 건 냉장고 안이 아니라 님 머릿속에서요. 냉장고에 뭐가 있는지 외우세요.', face: 'smug', gain: 14, shake: 1 },
        aggressive: { text: '고민할 시간에 그냥 문 닫으시죠. 지금 문 좀 그만 열었다 닫았다 해요. 냉장고가 경고 1회라고 말합니다.', face: 'furious', gain: 16, shake: 2 },
        calm: { text: '10초 고민하는 동안 김치가 발효된다고요? 전 그게 냉장고 안에서 시간이 흐른다고 봅니다. 그러니까 김치에게도 10초는 소중해요. 미안해하세요.', face: 'broken', gain: 18, shake: 1 }
      }
    },
    {
      id: 10,
      tag: '일상 억지',
      q: '알람 5분 스누즈는 시간을 아끼는 것인가 빚을 지는 것인가?',
      retorts: {
        normal: { text: '5분 더 자고 5분 뒤에 일어나는 건 빚이 아니라 계약입니다. 다만 그걸 12번 갚으면 출근 시간이 증발한다는 거죠.', face: 'nodding', gain: 13, shake: 1 },
        aggressive: { text: '5분 더 잔 걸로 화내지 마세요. 문제는 알람이 6개인 님이지 스누즈가 아니에요.', face: 'smug', gain: 15, shake: 1 },
        calm: { text: '5분 잠이 하루를 바꾼다고? 그건 오히려 좋아! 5분 늦은 하루도 하루입니다. 지각을 단축 버전이라고 부릅시다.', face: 'shocked', gain: 16, shake: 2 }
      }
    },
    {
      id: 11,
      tag: '방송 억지',
      q: '공식 어워즈에 올해의 인물이 있는데 비운의 활약상도 상인가?',
      retorts: {
        normal: { text: '비운의 활약상은 상이 아니라 기록이에요. 받으면 상, 안 받으면 인생. 그래도 조회수 반 투표 반 기준에서 탈락한 건 아픕니다.', face: 'smug', gain: 14, shake: 1 },
        aggressive: { text: '올해의 인물을 다른 사람이 가져갔다고 이렇게까지 화낼 필요는 없지 않나요? 축하해주세요. 데이터가 너무 찍혀서 어쩔 수 없었던 거예요.', face: 'furious', gain: 17, shake: 2 },
        calm: { text: '비운의 활약상이라니, 그거 받으면 다음 해에 더 큰 상을 받을 판이 생긴 겁니다. 상 받은 사람이 오히려 불안해야죠.', face: 'broken', gain: 16, shake: 1 }
      }
    },
    {
      id: 12,
      tag: '방송 억지',
      q: '데이터가 너무 찍혔다고 하면 그건 실력인가 조작인가?',
      retorts: {
        normal: { text: '데이터가 찍혔다고? 촬영을 많이 한 걸 뭐라고. 방송 40분 찍고 데이터 4시간 분량 나오는 건 흔한 일이에요.', face: 'nodding', gain: 12, shake: 1 },
        aggressive: { text: '조작이다 하시기 전에 500만 회 넘게 봐주신 횐님들이 먼저 억울합니다. 경고 1회 드립니다.', face: 'furious', gain: 18, shake: 3 },
        calm: { text: '오히려 좋아! 데이터가 너무 찍혀서 어쩔 수 없다면 그냥 GOOD. 숫자가 많은 게 이기는 겁니다. 이상한 방향으로 발달한 건 인정.', face: 'smug', gain: 15, shake: 1 }
      }
    },
    {
      id: 13,
      tag: '방송 억지',
      q: '후원을 꺼놓고 후원하지 마세요라고 하면 그건 매너인가 함정인가?',
      retorts: {
        normal: { text: '후원을 꺼놓고 하지 말라고 하면 그건 매너가 아니라 함정이지. 그런데 그걸 매주 하면 그건 그냥 시그니처 메뉴예요.', face: 'smug', gain: 15, shake: 1 },
        aggressive: { text: '후원하라는 것도 아니고 안 하라는 것도 아니고. 그걸로 빡치면 뭐가 되는 거예요. 그냥 횐님들은 수긍하시죠.', face: 'shocked', gain: 16, shake: 2 },
        calm: { text: '후원 끄고 하지 마세요라고 하면 오히려 후원하고 싶어지는 법. 그걸 후원 억제론이라고 부릅시다. 훌륭한 역발상!', face: 'broken', gain: 17, shake: 1 }
      }
    },
    {
      id: 14,
      tag: '방송 억지',
      q: '2주 휴방 전날에 2주 뒤에 BoA요라고 쓰면 그건 작별인가 예고인가?',
      retorts: {
        normal: { text: '봐요와 BoA를 같은 글자로 보는 순간 이미 님도 아재개그 학회 회원입니다. 환영합니다.', face: 'nodding', gain: 13, shake: 1 },
        aggressive: { text: '작별인사에 이렇게 화내는 사람 처음 봅니다. 2주 뒤에 BoA라니, 2주 동안만이라도 평화롭게 계세요.', face: 'furious', gain: 15, shake: 2 },
        calm: { text: '2주 휴방 동안 님은 뭐 하실 건데요? 1월 4일부터 17일까지 생방은 쉬어도 영상은 올라옵니다. 불침번도 있습니다. 그냥 편히 BoA요.', face: 'smug', gain: 14, shake: 1 }
      }
    },
    {
      id: 15,
      tag: '방송 억지',
      q: '휴방 중 불침번이 있으면 그건 휴방인가 교대근무인가?',
      retorts: {
        normal: { text: '휴방인데 불침번이 있으면 그건 휴방이 아니라 교대 근무라는 거죠. 본인은 쉬고 지인은 일하는 구조, 아주 병건합니다.', face: 'smug', gain: 14, shake: 1 },
        aggressive: { text: '불침번이라는 단어가 왜 나오는지부터 궁금하시죠? 지키는 사람이 방송을 하는 겁니다. 당직이 아니라 콘텐츠예요.', face: 'shocked', gain: 15, shake: 2 },
        calm: { text: '2주 동안 주인장 없이도 라이브를 볼 수 있다는 건 콘텐츠가 아니라 생존 키트지요. 오히려 좋아!', face: 'nodding', gain: 13, shake: 1 }
      }
    },
    {
      id: 16,
      tag: '방송 억지',
      q: '남자들이 35세쯤 되면 하나씩 갖게 되는 것, 그게 케이블인가 인생인가?',
      retorts: {
        normal: { text: '남자들이 35세쯤 되면 하나씩 갖게 되는 것, 그게 케이블 박스예요. 버려야 할 것도 있지만 한 일주일 뒤에 다시 찾게 된다는 게 함정입니다.', face: 'nodding', gain: 14, shake: 1 },
        aggressive: { text: '그걸 갖고 있다는 이유로 이렇게까지 부끄러워하지 않아도 됩니다. 30대에 생겼다면 아직 반이다. 경고 1회 드립니다.', face: 'furious', gain: 15, shake: 2 },
        calm: { text: '35세쯤 되면 케이블이든 뭐든 하나쯤 갖게 됩니다. 가진 자가 되는 셈이죠. 축하드립니다.', face: 'broken', gain: 17, shake: 1 }
      }
    },
    {
      id: 17,
      tag: '방송 억지',
      q: '늙어서 서러운 순간 월드컵에서 1위로 올라가면 그건 승리인가 자책인가?',
      retorts: {
        normal: { text: '늙어서 서러운 순간 월드컵에서 16강에 올라가면 기쁜 건가요, 원통한 건가요? 초대석 게스트도 함께 고민했을 테니 안심하세요.', face: 'nodding', gain: 13, shake: 1 },
        aggressive: { text: '1위로 올라갔다고 화내는 사람은 처음이네요. 그거면 적어도 늙은 건 아니라는 증거 아닙니까.', face: 'smug', gain: 14, shake: 1 },
        calm: { text: '오히려 좋아! 늙어서 서러운 게 하나도 없으면 그냥 늙은 거예요. 서러움이 있으니 아직 젊은 겁니다. 이상하게 좋은 소리네요.', face: 'broken', gain: 16, shake: 1 }
      }
    },
    {
      id: 18,
      tag: 'AI 억지',
      q: '맞춤형 공포 게임에서 내가 가장 무서워하는 걸 보여주면 그건 무서운 건가 내 취향 유출인가?',
      retorts: {
        normal: { text: '가장 무서워하는 걸 맞춤형으로 만들어 준다? 그건 공포 게임이 아니라 내 DNA 항목이에요. 왜 내 취향을 알려줘요?', face: 'shocked', gain: 15, shake: 2 },
        aggressive: { text: '그 게임이 내가 무서워하는 걸 알고 있다고? 그건 등급이 안 맞는 거지. 경고 1회 드립니다. 이 게임은 그만하고 다른 거 하세요.', face: 'furious', gain: 17, shake: 2 },
        calm: { text: '맞춤형 공포는 나에게만 특별한 거니까요. 무서우면 눈 감고 하면 됩니다. 안 보이면 안 무서워요.', face: 'broken', gain: 15, shake: 1 }
      }
    },
    {
      id: 19,
      tag: 'AI 억지',
      q: '가짜 AI에게 너 진짜야라고 물으면 그 답은 가짜 답인가 진짜 거짓말인가?',
      retorts: {
        normal: { text: '가짜 AI한테 너 진짜야라고 물었더니 아니라고 답하면 그 순간 그 AI가 진실을 말한 겁니다. 근데 그걸 가짜라고 하면 거짓말이 되는 건가요?', face: 'smug', gain: 16, shake: 1 },
        aggressive: { text: '가짜 AI에게 화내 봤자 그 AI는 저는 가짜가 아닙니다라고 합니다. 그게 답입니다.', face: 'shocked', gain: 14, shake: 2 },
        calm: { text: '진짜를 찾지 말고 가짜와도 친해져 보세요. 가짜 AI가 진짜보다 친절할 수도 있어요. 오히려 좋아!', face: 'nodding', gain: 14, shake: 1 }
      }
    },
    {
      id: 20,
      tag: 'AI 억지',
      q: 'AI에게 스타크래프트를 시키면 졌을 때 탓하는 건 나인가 AI인가?',
      retorts: {
        normal: { text: 'AI가 지면 그건 AI의 실력이지 님의 전략이 아니에요. 이겼을 때만 AI와 함께한 승리라고 하시면 안 됩니다.', face: 'smug', gain: 15, shake: 1 },
        aggressive: { text: 'AI한테 스타를 시켜놓고 생각이 없다고 화내지 마세요. 생각이 있으면 AI를 하는 게 아니라 님이 프로게이머입니다.', face: 'furious', gain: 16, shake: 2 },
        calm: { text: 'AI가 하는 스타를 관전하면 그건 게임이 아니라 대화예요. 혼자서도 사람이 있는 척하실 수 있는 거죠. 위대합니다.', face: 'broken', gain: 18, shake: 1 }
      }
    },
    {
      id: 21,
      tag: '먹방 억지',
      q: '전남친 스테이크 덮밥은 전남친이 만든 건가 스테이크가 전남친인 건가?',
      retorts: {
        normal: { text: '전남친 스테이크 덮밥은 스테이크의 잘못이 아니라 이름에 사연이 있다는 겁니다. 먹을 때마다 전남친이 떠오르면 그건 식사가 아니죠.', face: 'shocked', gain: 14, shake: 1 },
        aggressive: { text: '이름에 전남친이 들어갔다고 화내지 마세요. 먹다 보면 이름은 잊혀집니다. 남는 건 스테이크와 440킬로칼로리뿐입니다.', face: 'smug', gain: 15, shake: 1 },
        calm: { text: '전남친 스테이크 덮밥의 전남친이 스테이크 안에 들어가는 겁니다. 잠깐, 그건 식인 아닙니까.', face: 'broken', gain: 17, shake: 2 }
      }
    },
    {
      id: 22,
      tag: '일상 억지',
      q: '칼질하다 손가락을 살짝 베이면 그건 칼의 잘못인가 손가락의 배신인가?',
      retorts: {
        normal: { text: '칼은 잘못이 없습니다. 칼날의 얇음이 문제인 거죠. 손가락은 손가락대로, 칼은 칼대로 둘 다 책임지세요.', face: 'nodding', gain: 13, shake: 1 },
        aggressive: { text: '손가락이 베였는데 손가락을 탓해요? 칼도 억울합니다. 경고 1회 드립니다.', face: 'furious', gain: 14, shake: 2 },
        calm: { text: '밴드 하나 붙이고 손가락이 다시 태어난다고 하세요. 오히려 좋아! 새 피부가 더 매끄러울 수도 있어요.', face: 'broken', gain: 15, shake: 1 }
      }
    },
    {
      id: 23,
      tag: '인간관계 억지',
      q: '와이파이 비밀번호를 손님에게 알려주는 순간 그 집은 공공기관이 되는가?',
      retorts: {
        normal: { text: '와이파이 비밀번호를 알려주는 순간 그 집은 공공기관이 아니라 카페가 됩니다. 다음엔 손님에게 음료수를 청구하세요.', face: 'smug', gain: 14, shake: 1 },
        aggressive: { text: '비밀번호 알려줬다고 화내지 마세요. 그 사이 넷플릭스가 4K로 튈 뿐입니다.', face: 'shocked', gain: 15, shake: 2 },
        calm: { text: '우리 집 와이파이가 브랜드가 되는 겁니다. 손님은 많아지고 트래픽은 폭주하고, 좋은 거 맞나요?', face: 'broken', gain: 16, shake: 1 }
      }
    },
    {
      id: 24,
      tag: '인간관계 억지',
      q: '카톡 읽음은 읽은 것이니 답을 안 해도 되는 면허인가?',
      retorts: {
        normal: { text: '읽었으면 답을 해야 한다는 건 법이 아니라 예절입니다. 근데 읽고 3일 뒤에 답을 하면 그건 답이 아니라 보고서죠.', face: 'nodding', gain: 13, shake: 1 },
        aggressive: { text: '읽씹이라고 화내봤자 카카오가 바뀌는 건 없습니다. 상대방이 님을 생각 안 하고 있을 뿐이에요.', face: 'furious', gain: 16, shake: 2 },
        calm: { text: '읽었는데 안 읽은 척할 수도 있으니 이득이네요. 3일 뒤에 아 늦었네라고 하면 센스 있는 겁니다.', face: 'broken', gain: 15, shake: 1 }
      }
    },
    {
      id: 25,
      tag: '인간관계 억지',
      q: '단체 카톡방에서 ㅇㅇ만 한 사람도 회의 참석자로 봐야 하는가?',
      retorts: {
        normal: { text: 'ㅇㅇ만 한 사람도 회의 참석자로 봐주세요. 그분은 동의라는 무거운 판단을 내린 겁니다.', face: 'smug', gain: 14, shake: 1 },
        aggressive: { text: 'ㅇㅇ 보고 화내지 마세요. 진짜 안 읽은 사람이 12명 더 있습니다.', face: 'shocked', gain: 15, shake: 2 },
        calm: { text: '회의에서 가장 현명한 사람은 ㅇㅇ만 친 사람입니다. 나머지는 말로 스스로를 노출했으니까요.', face: 'nodding', gain: 13, shake: 1 }
      }
    },
    {
      id: 26,
      tag: '먹방 억지',
      q: '식당에서 마지막 남은 김치 한 조각은 누구의 것인가?',
      retorts: {
        normal: { text: '마지막 김치 한 조각은 먼저 수저를 든 사람의 것도 아니고 가장 나중에 남는 사람의 것도 아닙니다. 갈등이 시작된 순간 이미 주인이 없어요.', face: 'nodding', gain: 14, shake: 1 },
        aggressive: { text: '김치 한 조각으로 눈치 싸움 하는 거 너무 피곤하지 않아요? 그냥 드세요. 경고 1회 드립니다.', face: 'furious', gain: 16, shake: 2 },
        calm: { text: '마지막 김치는 먹는 사람의 것이 아니라 필요한 사람의 겁니다. 님이 필요한 사람이면 드시면 돼요.', face: 'broken', gain: 16, shake: 1 }
      }
    },
    {
      id: 27,
      tag: '일상 억지',
      q: '편의점에서 김 펴주세요라고 하면 그건 안내인가 부탁인가?',
      retorts: {
        normal: { text: '김 펴주세요는 안내가 아니라 부탁이에요. 거절하면 그건 친절의 부재가 아니라 김이 원래 김이라는 선언입니다. 이해가 안 되는데요?', face: 'smug', gain: 15, shake: 1 },
        aggressive: { text: '김을 펴 달라는 말에 화내지 마세요. 그분은 그냥 김만 보고 있는 겁니다.', face: 'shocked', gain: 14, shake: 2 },
        calm: { text: '김을 펴는 그 2초가 님의 하루를 고난의 2초로 만들어줄 겁니다. 해주세요.', face: 'broken', gain: 15, shake: 1 }
      }
    },
    {
      id: 28,
      tag: '일상 억지',
      q: '택배 문 앞에 놔두세요라고 하면 그 순간 계단은 내 사유지인가?',
      retorts: {
        normal: { text: '문 앞에 놔두세요라고 하면 그 순간 계단은 내 사유지가 됩니다. 다만 이웃이 지나가면 그 사유지가 소방 통로가 되는 거죠.', face: 'smug', gain: 15, shake: 1 },
        aggressive: { text: '택배가 없어졌다고 화내봤자 택배기사는 다음 집에 갑니다. 경고 1회 드립니다.', face: 'furious', gain: 15, shake: 2 },
        calm: { text: '문 앞에 택배가 놓인 하루는 뭔가 설레는 날입니다. 안 받았으면 내일 더 설레겠네요.', face: 'broken', gain: 16, shake: 1 }
      }
    },
    {
      id: 29,
      tag: '일상 억지',
      q: '어린이 문제집을 다 맞히면 그 사람은 성인 자격을 얻는가?',
      retorts: {
        normal: { text: '어린이 문제집을 다 맞혔다고 성인 자격이 생기는 건 아닙니다. 받침 있는 말 맞히기에서 못 버티는 성인이더라구요.', face: 'nodding', gain: 13, shake: 1 },
        aggressive: { text: '어린이 문제집에 화내지 마세요. 그 문제집은 님의 수준을 맞추려고 만든 게 아닙니다.', face: 'smug', gain: 15, shake: 1 },
        calm: { text: '어린이 문제집 만점은 아직 어린이라는 뜻이 아니라 기초가 탄탄하다는 뜻이에요. 자랑스러워하세요.', face: 'broken', gain: 14, shake: 1 }
      }
    },
    {
      id: 30,
      tag: '방송 억지',
      q: '만화 속 아이템 맞히기에서 정답을 찍어 맞히면 그건 지식인가 운인가?',
      retorts: {
        normal: { text: '만화 속 아이템을 찍어 맞혔으면 그건 지식이 아니라 우연의 일치예요. 근데 우연도 3번 맞히면 그건 전설입니다.', face: 'nodding', gain: 13, shake: 1 },
        aggressive: { text: '만화 속 아이템을 모른다고 화내지 마세요. 그건 님이 자란 세대가 다른 게 아니라, 아니, 다른 게 맞습니다.', face: 'shocked', gain: 15, shake: 2 },
        calm: { text: '찍어서 맞히면 관통맨 소리를 듣습니다. 님이 그 주인공이 될 수 있어요.', face: 'smug', gain: 14, shake: 1 }
      }
    },
    {
      id: 31,
      tag: '방송 억지',
      q: '책 제목 빈칸이 두 글자일 때 의와 를로 채워도 그건 문학인가?',
      retorts: {
        normal: { text: '책 제목 빈칸에 의와 를을 넣어서 문학이 된다고? 그건 문학이 아니라 조사 맞히기예요. 이해가 안 되는데요?', face: 'smug', gain: 14, shake: 1 },
        aggressive: { text: '책 제목 빈칸을 못 맞혔다고 화내지 마세요. 그 책은 님이 안 읽었을 뿐입니다. 책이 잘못한 게 아니에요.', face: 'furious', gain: 15, shake: 2 },
        calm: { text: '빈칸에 아무 글자나 넣어도 제목은 제목입니다. 그러므로 나는 비둘기다 같은 신작이 탄생했어요.', face: 'broken', gain: 18, shake: 1 }
      }
    },
    {
      id: 32,
      tag: '방송 억지',
      q: '내가 둠스데이 개혁안을 짜면 그건 개혁인가 재난 시나리오인가?',
      retorts: {
        normal: { text: '둠스데이 개혁안을 짠다고 세상이 바뀌는 건 아닙니다. 시크릿 워즈를 모르면 그냥 개혁안 흉내죠. 근데 그게 재밌는 겁니다.', face: 'nodding', gain: 13, shake: 1 },
        aggressive: { text: '2027년 개혁안을 보면서 화내지 말고 기다려보세요. 어차피 개혁은 안 되고 아이디어만 남아요.', face: 'furious', gain: 15, shake: 2 },
        calm: { text: '둠스데이가 와도 개혁안부터 내는 사람이 살아남습니다. 오늘 밤에 둠스데이 준비 위원회를 만들어 보세요.', face: 'broken', gain: 17, shake: 1 }
      }
    },
    {
      id: 33,
      tag: '방송 억지',
      q: '산타클로스의 걱정과 나의 걱정 중 뭐가 더 시급한가?',
      retorts: {
        normal: { text: '산타클로스의 걱정이 나의 걱정보다 시급하다고요? 그분은 전 세계 굴뚝을 24시간 안에 들어가야 합니다. 님 걱정은 원래 일이 더 중요합니다.', face: 'shocked', gain: 14, shake: 1 },
        aggressive: { text: '산타 걱정이나 하면서 화를 내는 건 이상하지만, 그분이 존재하지 않는다고 주장하면 그건 또 다른 문제입니다.', face: 'smug', gain: 15, shake: 1 },
        calm: { text: '산타가 걱정되면 우리가 산타가 되는 겁니다. 님은 올해 선물을 준비했어요?', face: 'nodding', gain: 13, shake: 1 }
      }
    },
    {
      id: 34,
      tag: '방송 억지',
      q: '브랜드 로고 컨설팅을 받았는데 이름이 그대로면 컨설팅을 받은 건가?',
      retorts: {
        normal: { text: '브랜드 로고 컨설팅을 받고 이름이 그대로면 그건 컨설팅이 아니라 확신 강화 서비스입니다. 값은 냈으니 됐어요.', face: 'smug', gain: 15, shake: 1 },
        aggressive: { text: '로고가 그대로라고 화내지 마세요. 원래 좋은 로고는 바꾸지 않습니다. 브랜드 로고 컨설팅이 원래 이런 겁니다.', face: 'shocked', gain: 14, shake: 2 },
        calm: { text: '로고가 그대로라는 건 처음부터 완벽했다는 뜻입니다. 축하드립니다.', face: 'broken', gain: 16, shake: 1 }
      }
    },
    {
      id: 35,
      tag: '먹방 억지',
      q: '유행하는 디저트 먹방을 보면서 안 먹으면 그건 다이어트인가 정신승리인가?',
      retorts: {
        normal: { text: '유행하는 디저트를 보기만 하고 안 먹으면 그건 다이어트가 아니라 정보 수집입니다. 위장에 따로 보고서를 보내세요.', face: 'nodding', gain: 13, shake: 1 },
        aggressive: { text: '유행 디저트를 안 먹는다고 화내지 마세요. 세상에 디저트는 많습니다. 다만 오늘은 이게 유행입니다.', face: 'furious', gain: 15, shake: 2 },
        calm: { text: '안 먹고 보기만 해도 칼로리는 0킬로칼로리입니다. 이게 가상현실 다이어트예요.', face: 'smug', gain: 14, shake: 1 }
      }
    },
    {
      id: 36,
      tag: '방송 억지',
      q: '노래방에서 I AM을 부르다 아이엠이 3자 지목처럼 들리면 그건 노래인가 처형인가?',
      retorts: {
        normal: { text: 'I AM을 부르는 순간 3자 지목이 들어오면 그건 노래가 아니라 처형입니다. 그래도 끝까지 부르면 그건 도전 아닌가요?', face: 'shocked', gain: 15, shake: 2 },
        aggressive: { text: '아이엠이 3자 지목처럼 들린다고 화내지 마세요. 그건 그냥 외국어가 어버버 나오는 겁니다.', face: 'smug', gain: 14, shake: 1 },
        calm: { text: 'I AM을 부르면 방에서 제일 중요한 사람이 되는 겁니다. 본인은 아이엠이라며 웃고 말지만요.', face: 'broken', gain: 17, shake: 1 }
      }
    },
    {
      id: 37,
      tag: '방송 억지',
      q: '더빙게임에서 원본이 더 웃기면 그건 더빙인가 안 한 건가?',
      retorts: {
        normal: { text: '더빙게임에서 원본이 더 웃기면 그건 더빙을 안 한 게 아니라 원본이 더 웃긴 거예요. 그럼 님은 왜 웃는 거죠?', face: 'smug', gain: 14, shake: 1 },
        aggressive: { text: '더빙이 원본보다 못하다고 화내지 마세요. 원본은 이미 오래전에 완성된 겁니다.', face: 'shocked', gain: 15, shake: 2 },
        calm: { text: '더빙이 원본을 이기면 레전드, 원본이 이기면 추억. 어느 쪽이든 손해가 없습니다.', face: 'nodding', gain: 14, shake: 1 }
      }
    },
    {
      id: 38,
      tag: '방송 억지',
      q: '울면 한 대라고 쓰면 그건 위로인가 통보인가?',
      retorts: {
        normal: { text: '울면 한 대는 위로가 아니라 통보입니다. 울지 않도록 미리 마음을 단단히 하시는 게 좋습니다. 제가 글을 쓸 때마다 이 문장이 떠오릅니다.', face: 'smug', gain: 15, shake: 1 },
        aggressive: { text: '울면 한 대에 화내지 마세요. 그건 때리겠다는 게 아니라 울지 마세요라는 뜻입니다. 아마도요.', face: 'furious', gain: 16, shake: 2 },
        calm: { text: '울면 한 대, 안 울면 0대. 이보다 공정한 계약이 어디 있습니까.', face: 'broken', gain: 17, shake: 1 }
      }
    },
    {
      id: 39,
      tag: '먹방 억지',
      q: '마녀스프가 절밥보다 맛없으면 그건 요리의 패배인가 종교의 승리인가?',
      retorts: {
        normal: { text: '마녀스프가 절밥보다 맛없으면 그건 요리의 패배가 아니라 이름의 승리입니다. 이름이 마녀스프니까 맛없어도 그럴듯하잖아요.', face: 'nodding', gain: 14, shake: 1 },
        aggressive: { text: '스프가 절밥보다 맛없다고 화내지 마세요. 그 스프는 마녀가 만든 겁니다. 원래 저주가 섞여 있어요.', face: 'shocked', gain: 15, shake: 2 },
        calm: { text: '맛없는 스프는 절밥과 비교해줘서 고마운 겁니다. 절밥은 영원히 1등입니다.', face: 'smug', gain: 14, shake: 1 }
      }
    },
    {
      id: 40,
      tag: '먹방 억지',
      q: '미생물 밥 주니까 좋으시죠라고 물으면 그건 식사 예절인가 실험 보고인가?',
      retorts: {
        normal: { text: '미생물 밥 주니까 좋으시죠라고 물으면 그건 식사 예절이 아니라 실험 보고입니다. 님은 식사인 줄 알았겠지만요.', face: 'shocked', gain: 15, shake: 2 },
        aggressive: { text: '미생물을 두고 화내지 마세요. 그 미생물도 님에게 밥을 받고 있으니 감사해야 합니다. 장내 군단이여.', face: 'furious', gain: 16, shake: 2 },
        calm: { text: '미생물 밥을 먹으면 장내 미생물이 행복해집니다. 님이 행복한지는 모르겠지만요.', face: 'broken', gain: 16, shake: 1 }
      }
    },
    {
      id: 41,
      tag: '연말 억지',
      q: '침착맨 2026년 마지막 스킨을 갈아입으면 그건 새해 준비인가 의식인가?',
      retorts: {
        normal: { text: '2026년 마지막 스킨을 갈아입으면 그건 새해 준비가 아니라 2026년을 마무리하는 의식입니다. 2027년에는 새 스킨이 또 나오겠죠.', face: 'nodding', gain: 13, shake: 1 },
        aggressive: { text: '스킨을 갈아입는다고 화내지 마세요. 그건 마지막이라는 뜻일 뿐입니다. 내년에도 분명 또 있습니다.', face: 'smug', gain: 14, shake: 1 },
        calm: { text: '오히려 좋아! 마지막 스킨을 입으면 2026년도 완성되는 겁니다. 2027년도 신뢰, 믿음으로 삽시다.', face: 'broken', gain: 17, shake: 1 }
      }
    },
    {
      id: 42,
      tag: '일상 억지',
      q: '월요일 9시 회의를 가볍게 하자고 하면 그건 가벼운 회의인가 최면인가?',
      retorts: {
        normal: { text: '월요일 9시에 가볍게 하자고 하면 그건 가벼운 회의가 아니라 최면입니다. 가볍게라는 단어가 회의를 무겁게 만듭니다. 이해가 안 되는데요?', face: 'smug', gain: 15, shake: 1 },
        aggressive: { text: '월요일 9시 회의에 화내지 마세요. 8시 55분에 이건 가벼운 거지 하고 한 번 더 물어보세요. 그럼 무거워집니다.', face: 'furious', gain: 16, shake: 2 },
        calm: { text: '가볍게라는 말을 듣고 가면 3시간짜리 회의도 잘 견딜 수 있습니다. 정신력으로 컨트롤하세요.', face: 'broken', gain: 15, shake: 1 }
      }
    },
    {
      id: 43,
      tag: '일상 억지',
      q: '커피 두 잔을 마셔야 정상이면 한 잔은 비정상인가?',
      retorts: {
        normal: { text: '커피 두 잔을 마셔야 정상이면 한 잔은 비정상인가요? 아닙니다. 커피는 0잔이 비정상입니다. 기준이 하나씩 올라가고 있을 뿐이에요.', face: 'nodding', gain: 13, shake: 1 },
        aggressive: { text: '커피 두 잔 마셨다고 화내지 마세요. 카페인은 님의 적이 아니라 출근길 동료입니다.', face: 'smug', gain: 14, shake: 1 },
        calm: { text: '두 잔을 마시면 두 잔의 커피를 마신 겁니다. 이보다 명확한 인과가 있습니까.', face: 'broken', gain: 15, shake: 1 }
      }
    },
    {
      id: 44,
      tag: '인간관계 억지',
      q: '약속에 5분 늦은 사람이 뛰어 들어오면 그건 성의인가 기타 솔로인가?',
      retorts: {
        normal: { text: '5분 늦고 뛰어 들어온 사람을 기타 솔로라고 부르는 건 그 사람 평가가 아니라 님 컨디션 평가입니다. 그래도 늦은 건 늦은 거죠.', face: 'shocked', gain: 14, shake: 1 },
        aggressive: { text: '5분 늦었다고 화내지 마세요. 늦은 사람도 뛰어왔으니 힘들 겁니다. 미안해하고 있다고요.', face: 'furious', gain: 15, shake: 2 },
        calm: { text: '5분 늦은 덕분에 님은 앉아서 나를 기다리는 사람을 관찰할 수 있었습니다. 사회성 훈련이에요.', face: 'nodding', gain: 13, shake: 1 }
      }
    },
    {
      id: 45,
      tag: '먹방 억지',
      q: '냉면에 겨자를 넣을지 말지로 가족이 갈리면 그건 선택인가 이념인가?',
      retorts: {
        normal: { text: '냉면에 겨자를 넣을지 말지로 가족이 갈리면 그건 선택이 아니라 이념입니다. 냉면 위에 겨자를 얹는 순간 가족 회의가 시작되죠.', face: 'smug', gain: 15, shake: 1 },
        aggressive: { text: '겨자로 화내지 마세요. 겨자는 냉면을 맵게 하는 게 아니라 님의 코를 뚫어주는 겁니다. 실제로요.', face: 'shocked', gain: 15, shake: 2 },
        calm: { text: '겨자를 넣으면 냉면이 이중으로 즐거워집니다. 코가 이게 냉면이냐고 물어봐요.', face: 'broken', gain: 16, shake: 1 }
      }
    },
    {
      id: 46,
      tag: '경제 억지',
      q: '배달 최소 주문 12,000원을 채우려고 2,000원을 얹으면 그건 절약인가 사치인가?',
      retorts: {
        normal: { text: '최소 주문을 채우려고 2,000원을 얹는 건 절약이 아니라 배달 앱을 위한 기부입니다. 그 2,000원은 배달비보다 비쌉니다.', face: 'nodding', gain: 14, shake: 1 },
        aggressive: { text: '최소 주문 금액 때문에 화내지 마세요. 그 2,000원만큼 뭔가 더 받는다는 기대가 있잖아요. 대개는 감자튀김일 겁니다.', face: 'smug', gain: 15, shake: 1 },
        calm: { text: '최소 주문을 채우면 주문의 성공을 맛보는 겁니다. 그 2,000원은 성공 비용이에요.', face: 'broken', gain: 16, shake: 1 }
      }
    },
    {
      id: 47,
      tag: '일상 억지',
      q: '오늘 할 일을 내일로 미루면 내일의 나는 남인가?',
      retorts: {
        normal: { text: '오늘 할 일을 내일로 미루면 내일의 나는 남인가요? 아닙니다. 어제의 님과 똑같은 사람입니다. 근데 왜 남처럼 느껴지죠?', face: 'shocked', gain: 15, shake: 2 },
        aggressive: { text: '미루는 거에 화내지 마세요. 내일의 나는 오늘의 님이 만든 겁니다. 책임져야 할 쪽은 미래예요.', face: 'furious', gain: 15, shake: 2 },
        calm: { text: '오히려 좋아! 오늘 할 일이 사라진 게 아니라 내일의 목표가 생긴 겁니다. 생산적이네요.', face: 'nodding', gain: 14, shake: 1 }
      }
    },
    {
      id: 48,
      tag: '연말 억지',
      q: '새해 목표를 1월 1일에 세우면 그건 계획인가 연례행사인가?',
      retorts: {
        normal: { text: '새해 목표를 1월 1일에 세우면 그건 계획이 아니라 연례행사입니다. 작년 목표를 지우고 새로 쓰는 것뿐이죠. 그래도 쓰는 게 낫습니다.', face: 'nodding', gain: 13, shake: 1 },
        aggressive: { text: '새해 목표에 화내지 마세요. 1월 1일은 원래 그런 날입니다. 그리고 님은 이미 2주 휴방 계획을 세우셨잖아요.', face: 'smug', gain: 14, shake: 1 },
        calm: { text: '오히려 좋아! 목표를 세운 것만으로 1등입니다. 실행은 2월에 하세요. 1월은 예열이니까요.', face: 'broken', gain: 15, shake: 1 }
      }
    }
  ];

  /* 새 라운드가 시작될 때 훈수꾼이 던지는 한마디 (점수/억지 게이지와 무관) */
  var roundPrompts = [
    '자, 다음 개소리다. 1·2·3 중에 하나 골라봐라 ㅋㅋ',
    '이번엔 이거다. 진지하게 답해봐요, 횐님.',
    '빵애~ 이거 답 없는데? 아무거나 눌러봐요.',
    '이 질문에 답하면 오늘 방송이 1분 늘어납니다. 자, 골라.',
    '훈수 각이 나온다. 어떻게 받아칠 건데?',
    '이건 진짜 골라야 된다? 어쩔 수 없지, 1·2·3.',
    '자, 이번엔 좀 어렵다. 그래도 아무거나 눌러봐요.',
    '이 억지 좀 맛있어 보이는데. 1·2·3 중에 골라봐.',
    '횐님의 억지 방어력이 시험대에 올랐습니다. 자, 시작.',
    '이거에 대해 어떻게 생각하는지 말해보세요. 경고 1회 드립니다.'
  ];

  var openingLine = '어서 와요, 횐님. 오늘의 억지 개소리 48개 준비했습니다. 세 가지 중에 골라서 받아쳐 보세요.';

  /* 억지 게이지 100% 달성 시 칭호 (훈수 방어 횟수 = 라운드 수 기준) */
  var rankTiers = [
    {
      tier: '관통',
      maxRounds: 5,
      titles: ['한 방 종결 관통맨', '침소리 직격 슬레이어', '팩트 체크메이트', '데이터가 너무 찍힌 자']
    },
    {
      tier: '면역',
      maxRounds: 7,
      titles: ['침소리 면역자', '훈수 방어대장', '오히려 좋아 체질', '빵애 수호자']
    },
    {
      tier: '끈질',
      maxRounds: 9,
      titles: ['끈질긴 횐님', '채팅창 수호자', 'ㅇㅇ 고정댓글러', '야생의 불침번']
    },
    {
      tier: '인내',
      maxRounds: Infinity,
      titles: ['억지 인내의 성인', '2주 휴방 생존자', 'BoA 당도한 자', '경고 1회 통과자']
    }
  ];

  var verdictStamp = {
    main: '억지 판결 확정',
    sub: '오늘 방송 종료 승인'
  };

  var disclaimer = '팬메이드 오리지널 패러디 게임 · 광고 없음 · 데이터 수집 없음 · 특정 인물과 공식 제휴 없음';

  var chatPollSeconds = 10;

  window.CHIM_LOGIC_DATA = {
    choiceMeta: choiceMeta,
    dilemmaOrder: ['normal', 'aggressive', 'calm'],
    dilemmas: dilemmas,
    roundPrompts: roundPrompts,
    openingLine: openingLine,
    rankTiers: rankTiers,
    verdictStamp: verdictStamp,
    disclaimer: disclaimer,
    chatPollSeconds: chatPollSeconds
  };
})();
