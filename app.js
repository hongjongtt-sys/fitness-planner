/* ================================================
   홈트 플래너 v7 — 맨몸 운동 단계표 · 구글 로그인 · 기기 간 합치기
   ================================================ */
// ===== 운동 데이터 =====
// E(id, 이름, 단위, 시작값, 목표값, 올림폭, 한쪽씩, 그림, [방법 3줄], 자주 하는 실수, 유튜브 검색어)
const E = (id, n, unit, base, top, inc, side, pose, how, miss, yt) => ({ id, n, unit, base, top, inc, side, pose, how, miss, yt });
const EX = [
  // --- 푸시업 (가슴·팔) ---
  E('wallpush','벽 푸시업','reps',10,20,2,false,'incline',['벽에서 한 걸음 떨어져 어깨너비로 손을 짚어요','몸을 일직선으로 두고 가슴이 벽에 닿을 듯 내려가요','팔꿈치는 몸통 쪽으로 45도'],'엉덩이가 뒤로 빠지면 운동이 안 돼요','벽 푸시업 자세'),
  E('inclinepush','식탁 짚고 푸시업','reps',8,16,2,false,'incline',['튼튼한 식탁이나 싱크대 끝을 짚어요','발끝부터 머리까지 일직선','가슴이 모서리에 닿을 때까지 내려가요'],'밀리는 의자·소파는 쓰지 않아요','인클라인 푸시업 자세'),
  E('kneepush','무릎 대고 푸시업','reps',8,16,2,false,'kneepush',['무릎을 바닥에 대고 손은 어깨보다 살짝 넓게','무릎부터 머리까지 일직선','가슴이 바닥 주먹 하나 높이까지'],'엉덩이를 들거나 고개만 숙이지 않기','무릎 푸시업 자세'),
  E('pushup','푸시업','reps',5,15,1,false,'plank',['손은 어깨 아래, 발끝으로 버텨요','몸통에 힘을 주고 일직선으로 내려가요','가슴이 바닥 가까이 가면 밀어 올려요'],'허리가 처지면 무릎 푸시업으로 돌아가요','정자세 푸시업'),
  E('slowpush','느린 푸시업','reps',5,12,1,false,'plank',['푸시업과 같은 자세','3초 동안 천천히 내려가요','1초 만에 밀어 올려요'],'속도가 빨라지면 다시 3초 세기','느린 푸시업 템포'),
  E('declinepush','발 올린 푸시업','reps',5,12,1,false,'plank',['의자나 소파에 발을 올려요','손은 바닥, 몸은 일직선','가슴 윗부분에 힘이 들어가요'],'허리가 꺾이지 않게 배에 힘','디클라인 푸시업'),
  E('diamondpush','다이아몬드 푸시업','reps',5,12,1,false,'plank',['두 손 검지·엄지로 다이아몬드 모양','팔꿈치를 몸에 붙여 내려가요','팔 뒤쪽(삼두)이 많이 써져요'],'손목이 아프면 손을 조금 벌려요','다이아몬드 푸시업'),
  E('archerpush','아처 푸시업','reps',4,10,1,true,'plank',['손을 아주 넓게 짚어요','한쪽 팔을 굽히며 그쪽으로 내려가고 다른 팔은 편 채로','양쪽 번갈아'],'편 팔은 살짝만 도와요','아처 푸시업'),
  // --- 어깨 ---
  E('chairpike','의자 짚고 파이크','reps',6,14,2,false,'pike',['의자 앞쪽을 손으로 짚고 엉덩이를 높이 들어 ㅅ자','머리가 손 사이로 내려가게 팔을 굽혀요','어깨로 밀어 올려요'],'의자가 밀리지 않게 벽에 붙여요','인클라인 파이크 푸시업'),
  E('pike','파이크 푸시업','reps',5,12,1,false,'pike',['바닥에서 엉덩이를 높이 들어 ㅅ자','정수리가 손 앞쪽 바닥으로 내려가요','어깨로 밀어 올려요'],'팔꿈치가 옆으로 벌어지지 않게','파이크 푸시업'),
  E('elevpike','발 올린 파이크','reps',4,10,1,false,'pike',['의자에 발을 올리고 손은 바닥','엉덩이를 높이 세워 상체를 거꾸로 가깝게','천천히 내려갔다 밀어 올려요'],'목에 힘 빼고 정수리 방향으로','엘리베이티드 파이크 푸시업'),
  // --- 팔 뒤(딥스) ---
  E('benchdip1','의자 딥스(무릎 굽혀)','reps',8,16,2,false,'dip',['튼튼한 의자 끝을 등 뒤로 짚어요','무릎을 90도로 굽히고 엉덩이를 앞으로','팔꿈치를 뒤로 굽혀 내려갔다 올라와요'],'어깨가 귀 쪽으로 솟으면 덜 내려가요','의자 딥스'),
  E('benchdip2','의자 딥스(다리 펴고)','reps',8,15,1,false,'dip',['다리를 쭉 펴서 발뒤꿈치로 버텨요','팔꿈치 90도까지만 내려가요','팔 뒤쪽으로 밀어 올려요'],'어깨 앞이 찌릿하면 덜 내려가요','벤치 딥스 다리 펴고'),
  E('benchdip3','한 다리 들고 딥스','reps',6,12,1,true,'dip',['다리 편 딥스에서 한 다리를 들어요','팔 힘으로 내려갔다 올라와요','다리를 바꿔 같은 횟수'],'몸이 흔들리면 다리 내려요','싱글레그 벤치 딥스'),
  // --- 스쿼트 (허벅지) ---
  E('chairsquat','의자 스쿼트','reps',10,20,2,false,'squat',['의자 앞에 서서 발은 어깨너비','엉덩이를 뒤로 빼며 의자에 살짝 닿을 때까지','발바닥 전체로 밀며 일어나요'],'무릎이 안쪽으로 모이지 않게','의자 스쿼트 자세'),
  E('squat','맨몸 스쿼트','reps',12,25,2,false,'squat',['발은 어깨너비, 발끝 살짝 바깥','가슴을 펴고 허벅지가 바닥과 나란할 때까지','뒤꿈치로 밀며 일어나요'],'뒤꿈치가 들리면 덜 앉아요','맨몸 스쿼트 정자세'),
  E('pausesquat','멈춤 스쿼트','reps',8,15,1,false,'squat',['스쿼트로 내려가요','가장 아래에서 3초 멈춰요','힘차게 일어나요'],'멈출 때 허리가 말리지 않게','포즈 스쿼트'),
  E('splitsquat','스플릿 스쿼트','reps',8,15,1,true,'lunge',['다리를 앞뒤로 크게 벌리고 서요','뒷무릎이 바닥에 닿을 듯 수직으로 내려가요','앞발 뒤꿈치로 밀며 올라와요'],'앞무릎이 안으로 꺾이지 않게','스플릿 스쿼트'),
  E('bulgarian','불가리안 스플릿 스쿼트','reps',6,14,1,true,'lunge',['뒷발을 의자 위에 올려요','앞다리로 천천히 내려갔다 올라와요','다리를 바꿔 같은 횟수'],'균형이 어려우면 벽을 짚어요','불가리안 스플릿 스쿼트 맨몸'),
  E('slowbulgarian','느린 불가리안','reps',6,12,1,true,'lunge',['불가리안 자세','3초 내려가고 1초 멈춤','힘차게 올라와요'],'앞발이 너무 가까우면 무릎이 아파요','템포 불가리안 스플릿 스쿼트'),
  E('boxpistol','한 발로 의자에 앉기','reps',4,10,1,true,'squat',['의자 앞에서 한 발을 앞으로 들어요','한 발로 천천히 앉아요','앉은 채 한 발로 일어나요'],'처음엔 손으로 문틀을 잡아도 돼요','박스 피스톨 스쿼트'),
  // --- 런지 ---
  E('assistlunge','의자 잡고 뒤로 런지','reps',8,14,2,true,'lunge',['의자 등받이를 한 손으로 잡아요','한 발을 뒤로 크게 빼며 내려가요','앞발로 밀며 제자리로'],'상체가 앞으로 쏟아지지 않게','리버스 런지 초보'),
  E('revlunge','뒤로 런지','reps',8,14,1,true,'lunge',['바르게 서서 한 발을 뒤로','두 무릎이 90도가 되게 내려가요','앞발 뒤꿈치로 밀며 돌아와요'],'발을 쿵 내려놓지 않기(소음)','리버스 런지'),
  E('sidelunge','사이드 런지','reps',8,14,1,true,'lunge',['발을 넓게 벌리고 서요','한쪽 무릎을 굽히며 엉덩이를 뒤로','반대 다리는 쭉 펴요'],'굽힌 무릎이 발끝을 넘지 않게','사이드 런지'),
  E('walklunge','제자리 앞뒤 런지','reps',6,12,1,true,'lunge',['앞으로 런지','일어나며 그 발을 바로 뒤로 보내 뒤로 런지','한 번이 앞+뒤'],'천천히, 발소리 없이','앞뒤 런지'),
  E('pauselunge','멈춤 런지','reps',6,12,1,true,'lunge',['뒤로 런지로 내려가요','아래에서 3초 멈춰요','올라와요'],'멈출 때 골반이 비틀리지 않게','포즈 런지'),
  // --- 엉덩이·뒷다리 ---
  E('bridge','글루트 브릿지','reps',12,25,2,false,'bridge',['누워서 무릎을 세우고 발은 엉덩이 가까이','엉덩이를 조이며 들어올려요','어깨-골반-무릎 일직선에서 1초'],'허리로 들지 말고 엉덩이로','글루트 브릿지'),
  E('pausebridge','브릿지 3초 멈춤','reps',10,20,2,false,'bridge',['브릿지로 올라가요','위에서 3초 엉덩이 꽉','천천히 내려와요'],'발뒤꿈치로 바닥을 미는 느낌','글루트 브릿지 홀드'),
  E('singlebridge','한 발 브릿지','reps',8,15,1,true,'bridge',['한 다리를 펴서 들어요','바닥 발로 엉덩이를 들어올려요','다리를 바꿔요'],'골반이 한쪽으로 기울지 않게','싱글레그 글루트 브릿지'),
  E('hipthrust','소파 힙 쓰러스트','reps',10,20,2,false,'bridge',['소파에 등 윗부분을 기대요','엉덩이를 바닥 가까이 내렸다가','엉덩이 힘으로 몸을 수평까지'],'턱을 당겨 시선은 무릎 쪽','맨몸 힙 쓰러스트'),
  E('singlethrust','한 발 힙 쓰러스트','reps',8,15,1,true,'bridge',['소파 힙 쓰러스트 자세','한 다리를 들어요','한 다리로 엉덩이를 올려요'],'소파가 밀리지 않게 벽에 붙여요','싱글레그 힙 쓰러스트'),
  E('sldl','한 발 데드리프트','reps',8,14,1,true,'hinge',['한 발로 서서 무릎은 살짝 굽혀요','상체를 숙이며 반대 다리를 뒤로 뻗어요','엉덩이 힘으로 일어나요'],'등이 둥글게 말리지 않게','싱글레그 루마니안 데드리프트 맨몸'),
  // --- 등 (당기기) ---
  E('superman','슈퍼맨','reps',10,20,2,false,'prone',['엎드려 팔을 앞으로 뻗어요','팔·가슴·다리를 동시에 살짝 들어요','1초 멈추고 내려요'],'목을 젖히지 말고 바닥을 봐요','슈퍼맨 운동'),
  E('ytw','엎드려 Y·T·W','reps',6,12,1,false,'prone',['엎드려 가슴을 살짝 들어요','팔로 Y, T, W 모양을 차례로 만들어요','Y·T·W 한 번이 1회'],'어깨를 귀에서 멀리','YTW 운동 엎드려'),
  E('snowangel','리버스 스노우엔젤','reps',8,15,1,false,'prone',['엎드려 가슴과 팔을 들어요','팔을 머리 위에서 엉덩이 옆까지 크게 원 그리기','팔은 바닥에 닿지 않게'],'허리 대신 등 윗부분으로','리버스 스노우엔젤'),
  E('swimmer','스위머','sec',20,45,5,false,'prone',['엎드려 팔다리를 들어요','수영하듯 반대 팔다리를 번갈아 차요','정해진 시간 동안'],'목은 길게, 시선은 바닥','스위머 운동 필라테스'),
  E('doorrow1','문틀 로우(조금 기울기)','reps',8,15,2,false,'row',['튼튼한 문틀 양옆을 두 손으로 잡아요','발을 문턱 가까이 두고 몸을 살짝 뒤로','등을 조이며 몸을 당겨 와요'],'문틀이 튼튼한지, 양말이 미끄럽지 않은지 먼저','문틀 로우 door frame row'),
  E('doorrow2','문틀 로우(많이 기울기)','reps',8,15,1,false,'row',['발을 문틀 쪽으로 더 가깝게','몸을 더 많이 뒤로 기울여요','가슴이 문틀에 가까워지게 당겨요'],'엉덩이가 빠지지 않게 일직선','도어프레임 로우'),
  E('towelrow','수건 문 로우','reps',8,15,1,false,'row',['닫힌 문 손잡이 양쪽에 수건을 걸어요','수건 양끝을 잡고 몸을 뒤로 기울여요','등을 조이며 당겨 와요'],'문이 확실히 닫혔는지 확인','수건 로우 문 손잡이'),
  E('onearmrow','한 팔 문틀 로우','reps',6,12,1,true,'row',['한 손으로 문틀을 잡아요','몸을 비스듬히 뒤로','한 팔로 당겨요'],'몸이 돌아가지 않게 배에 힘','원암 도어프레임 로우'),
  // --- 코어 (버티기) ---
  E('deadbug','데드버그','reps',8,16,2,true,'supine',['누워서 팔은 천장, 무릎은 90도로 들어요','반대 팔다리를 천천히 뻗어요','허리는 바닥에 붙인 채'],'허리가 뜨면 덜 뻗어요','데드버그 운동'),
  E('kneeplank','무릎 플랭크','sec',20,45,5,false,'kneeplank',['팔꿈치는 어깨 아래, 무릎은 바닥','무릎부터 머리까지 일직선','배에 힘 주고 숨은 계속'],'엉덩이가 너무 높거나 처지지 않게','무릎 플랭크'),
  E('plank','플랭크','sec',20,60,5,false,'plank',['팔꿈치를 어깨 아래, 발끝으로 버텨요','엉덩이를 조이고 배에 힘','숨 참지 말기'],'허리가 처지면 바로 쉬기','플랭크 정자세'),
  E('shouldertap','플랭크 어깨 터치','reps',10,24,2,false,'plank',['손바닥 플랭크 자세','한 손으로 반대 어깨를 터치','골반이 흔들리지 않게 번갈아'],'발을 넓게 벌리면 쉬워요','플랭크 숄더탭'),
  E('sideplank','사이드 플랭크','sec',15,45,5,true,'sideplank',['옆으로 누워 팔꿈치로 버텨요','골반을 들어 몸을 일직선','반대쪽도 같은 시간'],'처음엔 아래 무릎을 대도 돼요','사이드 플랭크'),
  E('hollow','할로우 홀드','sec',15,40,5,false,'supine',['누워서 허리를 바닥에 붙여요','팔다리와 어깨를 살짝 들어 바나나 모양','버텨요'],'허리가 뜨면 무릎을 굽혀요','할로우 바디 홀드'),
  E('slowclimber','느린 마운틴 클라이머','reps',10,24,2,false,'plank',['손바닥 플랭크 자세','한 무릎씩 가슴 쪽으로 천천히','발소리 없이 번갈아'],'엉덩이가 들리지 않게','슬로우 마운틴 클라이머'),
  // --- 복부 (굽히기·옆구리) ---
  E('crunch','크런치','reps',12,25,2,false,'supine',['누워 무릎을 세워요','배를 말듯이 어깨만 들어요','천천히 내려와요'],'손으로 목을 당기지 않기','크런치 정자세'),
  E('legraise','누워 다리 내리기','reps',8,16,2,false,'supine',['누워서 다리를 천장으로 들어요','허리를 붙인 채 천천히 내려요','바닥 닿기 전에 다시 올려요'],'허리가 뜨면 무릎을 굽혀서','레그 레이즈 허리 안 아프게'),
  E('bicycle','바이시클 크런치','reps',12,24,2,false,'supine',['누워 손은 머리 옆, 다리는 들어요','팔꿈치와 반대 무릎을 가깝게','자전거 타듯 번갈아'],'빠르게보다 크게 비틀기','바이시클 크런치'),
  E('twist','러시안 트위스트','reps',12,24,2,false,'seated',['앉아서 상체를 살짝 뒤로','두 손을 모아 좌우로 돌려요','익숙해지면 발을 들어요'],'팔만 말고 몸통을 돌려요','러시안 트위스트'),
  E('vup','무릎 V업','reps',8,16,2,false,'seated',['앉아서 손은 뒤로 짚고 다리를 들어요','무릎을 가슴 쪽으로 당겼다 펴요','발은 바닥에 닿지 않게'],'허리를 둥글게 말지 않기','니업 시티드 니턱'),
  // --- 저소음 유산소 (점프 없음) ---
  E('march','제자리 걷기','sec',60,60,0,false,'stand',['팔을 크게 흔들며 제자리 걷기','무릎을 편하게 들어요','숨이 조금 찰 정도로'],'발을 쿵쿵 구르지 않기','제자리 걷기 운동'),
  E('highknee','무릎 높이 걷기','sec',40,40,0,false,'stand',['제자리에서 무릎을 배꼽 높이까지','반대 팔을 함께 들어요','빠르게 번갈아'],'점프하지 않고 걷듯이','하이니 마칭 저소음'),
  E('stepjack','스텝 잭','sec',40,40,0,false,'stand',['한 발씩 옆으로 벌리며 팔을 머리 위로','다시 모으며 팔을 내려요','점프 없는 팔벌려뛰기'],'리듬 있게, 발소리 없이','스텝잭 점프없는 팔벌려뛰기'),
  E('skater','스케이터 스텝','sec',40,40,0,false,'lunge',['옆으로 크게 한 걸음, 뒷발은 대각선 뒤로','팔은 반대로 흔들어요','좌우 번갈아'],'뛰지 말고 디디기','저소음 스케이터'),
  E('squatknee','스쿼트 + 무릎 올리기','sec',40,40,0,false,'squat',['스쿼트로 앉았다 일어나요','일어나며 한 무릎을 들어요','좌우 번갈아'],'무릎 들 때 몸이 기울지 않게','스쿼트 니업'),
  E('boxing','섀도 복싱','sec',40,40,0,false,'stand',['한 발 앞, 주먹은 얼굴 앞','잽·스트레이트를 빠르게','발은 가볍게 리듬'],'팔을 끝까지 쭉 펴서 털지 않기','섀도복싱 홈트'),
  E('noburpee','점프 없는 버피','sec',40,40,0,false,'plank',['앉아서 손을 짚고 한 발씩 뒤로','플랭크 자세에서 한 발씩 앞으로','일어나 팔을 위로'],'발을 던지지 말고 걸어서','점프 없는 버피'),
  // --- 밀리터리(군대식 PT, 점프 없는 버전) ---
  E('eightcount','8카운트 바디빌더','sec',45,45,0,false,'plank',['1 쪼그려 앉아 손 짚기 · 2 한 발씩 뒤로 플랭크','3·4 푸시업 한 번 · 5·6 다리 한 발씩 벌렸다 모으기','7 한 발씩 앞으로 · 8 일어서기'],'발을 던지지 말고 한 발씩 디뎌요(소음)','8 count bodybuilder no jump'),
  E('flutter','플러터 킥','sec',30,30,0,false,'supine',['누워서 손은 엉덩이 아래, 허리는 바닥에','두 다리를 살짝 들어요','수영하듯 위아래로 번갈아 차요'],'허리가 뜨면 다리를 더 높이 들어요','플러터 킥'),
  E('situp','윗몸일으키기','sec',40,40,0,false,'seated',['누워 무릎을 세우고 팔은 가슴 앞에 X','배 힘으로 상체를 끝까지 일으켜요','천천히 내려가요'],'목을 당기지 말고 배로','군대 윗몸일으키기 자세'),
  E('bearcrawl','제자리 베어 크롤','sec',30,30,0,false,'kneeplank',['네발 자세에서 무릎을 바닥에서 살짝 띄워요','반대 손발을 번갈아 살짝 들었다 놓아요','등은 평평하게'],'엉덩이가 높이 솟지 않게','베어 크롤 제자리'),
  E('plankstep','플랭크 다리 벌리기','sec',30,30,0,false,'plank',['손바닥 플랭크 자세','한 발씩 옆으로 벌렸다 모아요','점프 없는 플랭크 잭'],'골반이 흔들리지 않게','플랭크 잭 스텝'),
  // --- 준비운동 ---
  E('armcircle','팔 돌리기','sec',40,40,0,false,'stand',['팔을 옆으로 뻗어요','작은 원에서 큰 원으로','중간에 방향 바꾸기'],'어깨를 으쓱하지 않기','팔 돌리기 워밍업'),
  E('hipcircle','골반 돌리기','sec',40,40,0,false,'stand',['손은 허리, 발은 어깨너비','골반으로 큰 원 그리기','중간에 방향 바꾸기'],'상체는 가만히','골반 돌리기 스트레칭'),
  E('catcow','고양이-소 자세','sec',40,40,0,false,'kneeplank',['네발 자세','숨 내쉬며 등을 둥글게','숨 마시며 가슴을 내밀어요'],'천천히, 호흡에 맞춰','고양이 소 자세'),
  E('goodmorning','맨몸 굿모닝','sec',40,40,0,false,'hinge',['손은 가슴 앞, 무릎은 살짝 굽혀요','등을 편 채 상체를 숙여요','엉덩이로 일어나요'],'등이 말리지 않게','맨몸 굿모닝 운동'),
  E('worldgreat','런지 자세 비틀기','sec',40,40,0,true,'lunge',['런지 자세에서 앞발 안쪽에 손을 짚어요','반대 팔을 천장으로 열어요','양쪽 번갈아'],'뒷다리를 쭉 펴요','월드 그레이티스트 스트레칭'),
  // --- 스트레칭 ---
  E('quadst','허벅지 앞 늘리기','sec',30,30,0,true,'stand',['벽을 짚고 한 발목을 잡아요','발뒤꿈치를 엉덩이 쪽으로','무릎은 아래를 향하게'],'허리를 젖히지 않기','허벅지 앞 스트레칭'),
  E('hamst','허벅지 뒤 늘리기','sec',30,30,0,true,'seated',['앉아 한 다리를 쭉 펴요','등을 편 채 발끝 쪽으로 숙여요','당기는 느낌에서 멈춤'],'반동 주지 않기','햄스트링 스트레칭'),
  E('chestst','문틀 가슴 늘리기','sec',30,30,0,false,'stand',['문틀에 팔꿈치를 어깨 높이로 대요','한 발 앞으로 나가며 가슴을 열어요','숨을 길게'],'어깨가 아프면 팔 높이를 낮춰요','문틀 가슴 스트레칭'),
  E('childpose','아이 자세','sec',40,40,0,false,'kneeplank',['무릎 꿇고 엉덩이를 발뒤꿈치로','팔을 앞으로 길게 뻗어요','등이 늘어나는 느낌'],'숨을 길게 내쉬어요','아이 자세 차일드포즈'),
  E('figure4','누워 엉덩이 늘리기','sec',30,30,0,true,'supine',['누워서 한 발목을 반대 무릎 위에','아래 다리를 가슴 쪽으로 당겨요','엉덩이 바깥이 늘어나요'],'머리와 어깨는 바닥에','누워서 이상근 스트레칭'),
  E('calfst','종아리 늘리기','sec',30,30,0,true,'lunge',['벽을 짚고 한 발을 뒤로','뒷발 뒤꿈치를 바닥에 붙여요','앞무릎을 굽혀요'],'뒷발 끝이 앞을 보게','종아리 스트레칭'),
  E('roller','폼롤러 허벅지·등 풀기','sec',60,60,0,false,'prone',['폼롤러 위에 허벅지나 등을 올려요','천천히 앞뒤로 굴려요','아픈 곳에서 몇 초 멈춤'],'뼈와 허리 위는 굴리지 않기','폼롤러 사용법'),
  // --- 도구 동작 (내 정보에서 가진 도구를 켜면 나옴, 던지기·쿵 소리 동작은 뺌) ---
  // 스텝박스
  E('boxsquat','박스 스쿼트','reps',10,20,2,false,'squat',['스텝박스를 뒤에 두고 서요','엉덩이가 박스에 살짝 닿을 때까지 앉아요','뒤꿈치로 밀며 일어나요'],'털썩 앉지 말고 닿기만','박스 스쿼트'),
  E('stepup','스텝박스 스텝업','reps',8,15,1,true,'lunge',['박스에 한 발을 완전히 올려요','올린 발 뒤꿈치로 밀며 올라서요','천천히 내려와요'],'아래 발로 차고 오르지 않기','스텝박스 스텝업'),
  E('stepknee','스텝업 + 무릎 올리기','reps',8,14,1,true,'lunge',['박스에 올라서며','반대 무릎을 배꼽 높이까지 들어요','천천히 내려와요'],'내려올 때 쿵 소리 안 나게','스텝업 니업'),
  E('latstep','옆으로 스텝업','reps',8,14,1,true,'lunge',['박스 옆에 서서 가까운 발을 올려요','옆으로 올라서요','천천히 내려와요'],'무릎이 안으로 모이지 않게','래터럴 스텝업'),
  E('slowstep','3초 내려오는 스텝업','reps',6,12,1,true,'lunge',['스텝업으로 올라서요','3초 동안 천천히 내려와요','바닥 발은 살짝만 닿기'],'박스 위 다리로 버텨요','이센트릭 스텝다운'),
  E('toetap','스텝박스 토탭','sec',40,40,0,false,'stand',['박스 앞에 서요','발끝으로 박스 위를 번갈아 톡톡','팔도 같이 흔들어요'],'발끝으로 가볍게, 쿵 소리 없이','스텝박스 토탭'),
  // 짐볼
  E('gbbridge','짐볼 브릿지','reps',10,20,2,false,'bridge',['누워서 종아리를 짐볼 위에 올려요','엉덩이를 들어 일직선','천천히 내려와요'],'공이 흔들리면 팔을 넓게 벌려요','짐볼 브릿지'),
  E('gbbackext','짐볼 백 익스텐션','reps',10,18,2,false,'prone',['짐볼에 배를 대고 엎드려 발은 벽에','상체를 일직선까지 들어요','천천히 내려와요'],'허리를 꺾을 만큼 많이 들지 않기','짐볼 백 익스텐션'),
  E('gbcurl','짐볼 햄스트링 컬','reps',8,15,1,false,'bridge',['짐볼 브릿지 자세에서','발뒤꿈치로 공을 엉덩이 쪽으로 당겨요','엉덩이는 든 채로 다시 펴요'],'엉덩이가 내려가지 않게','짐볼 햄스트링 컬'),
  E('gbcurl1','한 다리 짐볼 컬','reps',6,12,1,true,'bridge',['짐볼 컬 자세에서 한 다리를 들어요','한 발로 공을 당겼다 펴요','다리를 바꿔요'],'골반이 기울지 않게','싱글레그 짐볼 햄스트링 컬'),
  E('gbcrunch','짐볼 크런치','reps',12,25,2,false,'seated',['짐볼에 허리를 대고 기대요','배를 말듯이 상체를 들어요','천천히 뒤로 젖혀요'],'목을 손으로 당기지 않기','짐볼 크런치'),
  E('gbplank','짐볼 플랭크','sec',20,50,5,false,'kneeplank',['짐볼 위에 팔꿈치를 올려요','무릎 또는 발끝으로 일직선','공이 굴러가지 않게 버텨요'],'처음엔 무릎을 대고','짐볼 플랭크'),
  E('gbpass','짐볼 패스','reps',8,16,2,false,'supine',['누워서 짐볼을 손에 들어요','팔다리를 동시에 들어 공을 다리 사이로 넘겨요','다시 손으로 받아요'],'허리를 바닥에 붙인 채','짐볼 패스'),
  E('gbrollout','짐볼 롤아웃','reps',6,14,1,false,'kneeplank',['무릎 꿇고 팔뚝을 짐볼 위에','공을 앞으로 굴리며 몸을 길게','배 힘으로 돌아와요'],'허리가 처지기 전까지만 굴려요','짐볼 롤아웃'),
  E('gbstretch','짐볼 등 펴기','sec',45,45,0,false,'supine',['짐볼에 등을 대고 누워요','팔을 머리 위로 벌려 가슴을 열어요','숨을 길게 쉬어요'],'어지러우면 바로 내려와요','짐볼 등 스트레칭'),
  // 메디신볼
  E('mbtwist','볼 러시안 트위스트','reps',12,24,2,false,'seated',['앉아서 볼을 가슴 앞에 들어요','상체를 살짝 뒤로 기울여요','좌우로 볼을 옮겨요'],'팔만 말고 몸통을 돌려요','메디신볼 러시안 트위스트'),
  E('mbchop','볼 우드찹','reps',8,15,1,true,'stand',['볼을 한쪽 어깨 위로 들어요','반대쪽 무릎 아래로 대각선으로 내려요','다시 올려요'],'바닥에 내리치지 않기(소음)','메디신볼 우드찹'),
  E('mbtwistup','발 들고 볼 트위스트','reps',12,24,2,false,'seated',['볼 트위스트 자세에서 발을 들어요','좌우로 볼을 옮겨요','발은 바닥에 닿지 않게'],'허리가 둥글게 말리면 발 내려요','메디신볼 트위스트 발 들고'),
  E('mbvup','볼 V업','reps',6,14,1,false,'supine',['누워서 볼을 머리 위로 들어요','팔다리를 동시에 들어 볼을 발끝에 대요','천천히 내려와요'],'무릎을 굽혀도 돼요','메디신볼 V업'),
  E('mbthruster','볼 쓰러스터','sec',40,40,0,false,'squat',['볼을 가슴 앞에 들고 스쿼트','일어나며 볼을 머리 위로 쭉','반복'],'던지지 않기(소음)','메디신볼 쓰러스터'),
];
const EX_MAP = Object.fromEntries(EX.map(e => [e.id, e]));

// ===== 단계표 (쉬운 것 → 어려운 것) =====
const TRACKS = {
  push:     { n:'푸시업',       part:'가슴·팔',   steps:['wallpush','inclinepush','kneepush','pushup','slowpush','declinepush','diamondpush','archerpush'], start:2 },
  shoulder: { n:'어깨',         part:'어깨',      steps:['chairpike','pike','elevpike'], start:0 },
  dip:      { n:'팔 뒤(딥스)',  part:'팔 뒤쪽',   steps:['benchdip1','benchdip2','benchdip3'], start:0 },
  squat:    { n:'스쿼트',       part:'허벅지',    steps:['chairsquat','squat','pausesquat','splitsquat','bulgarian','slowbulgarian','boxpistol'], start:1 },
  lunge:    { n:'런지',         part:'허벅지·균형', steps:['assistlunge','revlunge','sidelunge','walklunge','pauselunge'], start:1 },
  hinge:    { n:'엉덩이',       part:'엉덩이·뒷다리', steps:['bridge','pausebridge','singlebridge','hipthrust','singlethrust','sldl'], start:0 },
  row:      { n:'당기기',       part:'등',        steps:['doorrow1','doorrow2','towelrow','onearmrow'], start:0 },
  back:     { n:'등·자세',      part:'등 윗부분·자세', steps:['superman','ytw','snowangel','swimmer'], start:0 },
  core:     { n:'버티기',       part:'코어',      steps:['deadbug','kneeplank','plank','shouldertap','sideplank','hollow','slowclimber'], start:1 },
  abs:      { n:'복부',         part:'배·옆구리', steps:['crunch','legraise','bicycle','twist','vup'], start:0 },
  // 도구 단계표: 켜면 아래 GEAR 표대로 맨몸 동작 대신 들어감
  step:     { n:'스텝박스',     part:'허벅지·엉덩이', gear:'stepbox', steps:['stepup','stepknee','latstep','slowstep'], start:0 },
  gbleg:    { n:'짐볼 뒷다리',  part:'엉덩이·햄스트링', gear:'gymball', steps:['gbbridge','gbbackext','gbcurl','gbcurl1'], start:0 },
  gbcore:   { n:'짐볼 코어',    part:'배', gear:'gymball', steps:['gbcrunch','gbplank','gbpass','gbrollout'], start:0 },
  mbcore:   { n:'메디신볼 코어', part:'배·옆구리', gear:'medball', steps:['mbtwist','mbchop','mbtwistup','mbvup'], start:0 },
};
// 도구를 켜면 바뀌는 자리: [운동 종류, 원래 단계표, 도구 단계표]
const GEAR = {
  stepbox: { n:'스텝박스', swaps:[['legs','lunge','step']], cardio:'toetap' },
  gymball: { n:'짐볼',     swaps:[['legs','hinge','gbleg'],['pull','abs','gbcore']], stretch:'gbstretch' },
  medball: { n:'메디신볼', swaps:[['push','core','mbcore'],['full','core','mbcore']], cardio:'mbthruster' },
};
const TRACK_KEYS = Object.keys(TRACKS);

// ===== 밖에서 하는 유산소 단계 =====
// 러닝: [뛰기 분, 걷기 분, 반복]
const RUN_STEPS = [
  { run:1, walk:2, rep:8,  n:'1분 뛰고 2분 걷기 × 8' },
  { run:2, walk:2, rep:6,  n:'2분 뛰고 2분 걷기 × 6' },
  { run:3, walk:2, rep:5,  n:'3분 뛰고 2분 걷기 × 5' },
  { run:5, walk:2, rep:4,  n:'5분 뛰고 2분 걷기 × 4' },
  { run:8, walk:2, rep:3,  n:'8분 뛰고 2분 걷기 × 3' },
  { run:10, walk:1, rep:3, n:'10분 뛰고 1분 걷기 × 3' },
  { run:15, walk:1, rep:2, n:'15분 뛰고 1분 걷기 × 2' },
  { run:25, walk:0, rep:1, n:'25분 쉬지 않고 달리기' },
  { run:30, walk:0, rep:1, n:'30분 쉬지 않고 달리기' },
  { run:40, walk:0, rep:1, n:'40분 쉬지 않고 달리기' },
];
// 줄넘기: [넘기 초, 쉬기 초, 반복]
const ROPE_STEPS = [
  { on:30,  off:30, rep:10, n:'30초 넘고 30초 쉬기 × 10' },
  { on:45,  off:30, rep:10, n:'45초 넘고 30초 쉬기 × 10' },
  { on:60,  off:30, rep:10, n:'1분 넘고 30초 쉬기 × 10' },
  { on:90,  off:30, rep:8,  n:'1분 30초 넘고 30초 쉬기 × 8' },
  { on:120, off:30, rep:8,  n:'2분 넘고 30초 쉬기 × 8' },
  { on:180, off:60, rep:6,  n:'3분 넘고 1분 쉬기 × 6' },
  { on:300, off:60, rep:5,  n:'5분 넘고 1분 쉬기 × 5' },
];

// ===== 하루 운동 종류 =====
const DAY_TYPES = {
  push: { n:'밀기 + 코어',   short:'밀기',   desc:'가슴·어깨·팔 뒤쪽',  tracks:['push','shoulder','dip','core'], extra:'abs' },
  legs: { n:'다리 + 엉덩이', short:'다리',   desc:'허벅지·엉덩이·복부', tracks:['squat','hinge','lunge','abs'], extra:'core' },
  pull: { n:'등 + 자세',     short:'등',     desc:'등·굽은 자세·코어', tracks:['row','back','core','abs'], extra:'hinge' },
  military: { n:'밀리터리 서킷', short:'밀리터리', desc:'군대식 PT · 점프 없이', military:true },
  full: { n:'전신 서킷',     short:'전신',   desc:'근력 + 땀 빼기',     tracks:['squat','push','hinge','row','core'], circuit:true },
  out:  { n:'유산소',        short:'유산소', desc:'러닝·줄넘기·천국의 계단', outdoor:true },
  rest: { n:'회복',          short:'회복',   desc:'걷기 + 스트레칭',    recovery:true },
};
// 요일(0=일) → 운동 종류 기본값
const DEFAULT_WEEK = ['rest','push','legs','out','pull','military','out'];
// 밀리터리 서킷: 이 순서로 바퀴를 돈다 (track이 있으면 그 단계표의 지금 동작)
const MILITARY = [{ ex:'eightcount' }, { track:'push' }, { ex:'flutter' }, { track:'squat' }, { ex:'situp' }, { ex:'bearcrawl' }, { ex:'plankstep' }];
const WARMUP = ['march','armcircle','hipcircle','catcow','goodmorning','worldgreat'];
const STRETCH = ['quadst','hamst','chestst','figure4','calfst','childpose'];
const CARDIO = ['highknee','stepjack','skater','squatknee','boxing','noburpee'];

// 천국의 계단(계단 오르기 기계): [전체 분, 빠르게 1분 구간 수]
const STAIR_STEPS = [
  { min:10, fast:0, n:'편한 속도로 10분' },
  { min:12, fast:0, n:'편한 속도로 12분' },
  { min:15, fast:0, n:'편한 속도로 15분' },
  { min:15, fast:3, n:'15분 · 중간에 1분씩 빠르게 3번' },
  { min:20, fast:0, n:'편한 속도로 20분' },
  { min:20, fast:5, n:'20분 · 중간에 1분씩 빠르게 5번' },
  { min:25, fast:0, n:'편한 속도로 25분' },
  { min:30, fast:0, n:'편한 속도로 30분' },
  { min:30, fast:8, n:'30분 · 중간에 1분씩 빠르게 8번' },
];

// ===== 동작 그림 (막대 인형) =====
// 200×110 칸, 바닥 y=100. 머리는 연두, 몸은 흰 선.
const POSES = {
  stand:     { h:[100,18], l:['M100 28 L100 62','M100 36 L84 54','M100 36 L116 54','M100 62 L90 98','M100 62 L110 98'] },
  squat:     { h:[92,34],  l:['M92 44 L84 70','M90 50 L122 52','M84 70 L112 74','M112 74 L104 98','M84 70 L98 86 L92 98'] },
  lunge:     { h:[100,16], l:['M100 26 L100 60','M100 34 L90 52','M100 34 L110 52','M100 60 L126 74 L126 98','M100 60 L82 82 L64 96'] },
  plank:     { h:[160,58], l:['M150 62 L50 90','M146 64 L148 98','M132 68 L130 98','M50 90 L36 98'] },
  kneepush:  { h:[160,60], l:['M150 64 L82 88','M146 66 L148 98','M82 88 L76 98','M76 98 L46 96'] },
  kneeplank: { h:[156,62], l:['M146 66 L84 82','M144 68 L134 92 L156 96','M84 82 L80 98','M80 98 L50 96'] },
  incline:   { h:[150,30], l:['M144 38 L70 92','M142 40 L162 56','M162 56 L170 50','M70 92 L58 98'], x:'M168 40 L168 98 M150 46 L186 46' },
  pike:      { h:[150,82], l:['M146 72 L110 40','M110 40 L66 96','M146 74 L152 98','M140 70 L140 98'] },
  dip:       { h:[90,24],  l:['M90 34 L94 62','M92 40 L74 54 L70 64','M94 62 L128 64','M128 64 L138 98'], x:'M54 64 L80 64 M58 64 L58 98 M76 64 L76 98' },
  bridge:    { h:[40,90],  l:['M50 88 L110 64','M110 64 L134 72 L140 98','M50 92 L80 96'] },
  hinge:     { h:[70,40],  l:['M78 46 L118 54','M80 48 L82 76','M118 54 L120 98','M118 54 L166 48'] },
  prone:     { h:[150,84], l:['M140 88 L70 92','M150 80 L182 76','M70 92 L30 88'] },
  supine:    { h:[40,90],  l:['M50 92 L110 92','M110 92 L130 70 L150 66','M52 90 L70 60'] },
  sideplank: { h:[156,52], l:['M148 58 L56 94','M144 62 L146 98 L128 98','M146 58 L148 28'] },
  seated:    { h:[80,40],  l:['M84 50 L100 92','M100 92 L130 74 L150 82','M86 56 L116 66'] },
  row:       { h:[106,34], l:['M104 44 L80 92','M100 52 L140 50','M80 92 L110 98','M110 98 L116 98'], x:'M144 18 L144 100 M148 18 L148 100' },
};
function poseSVG(key, cls='fig-svg'){
  const p = POSES[key] || POSES.stand;
  return `<svg class="${cls}" viewBox="0 0 200 110" aria-hidden="true">
    <line x1="14" y1="100" x2="186" y2="100" stroke="var(--line2)" stroke-width="3" stroke-linecap="round"/>
    ${p.x ? `<path d="${p.x}" stroke="var(--mute)" stroke-width="4" fill="none" stroke-linecap="round"/>` : ''}
    ${p.l.map(d => `<path d="${d}" stroke="var(--ink)" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
    <circle cx="${p.h[0]}" cy="${p.h[1]}" r="10" fill="var(--lime)"/>
  </svg>`;
}

// ===== 유틸 =====
const $ = id => document.getElementById(id);
const DAYS = ['일','월','화','수','목','금','토'];
const pad2 = n => String(n).padStart(2,'0');
function dateStr(d){ return `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`; }
function today(){ return dateStr(new Date()); }
function parseDate(k){ const [y,m,d] = k.split('-').map(Number); return new Date(y, m-1, d); }
function addDays(k, n){ const d = parseDate(k); d.setDate(d.getDate()+n); return dateStr(d); }
function getMonday(k){ const d = parseDate(k); const w = d.getDay(); d.setDate(d.getDate() - (w === 0 ? 6 : w-1)); return dateStr(d); }
function fmtDate(k){ const d = parseDate(k); return `${d.getMonth()+1}/${d.getDate()}(${DAYS[d.getDay()]})`; }
function fmtClock(s){ s = Math.max(0, Math.ceil(s)); return s >= 60 ? `${Math.floor(s/60)}:${pad2(s%60)}` : String(s); }
function fmtMin(s){ const m = Math.round(s/60); return m < 1 ? '1분 미만' : `${m}분`; }
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(msg){ const t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(()=>t.classList.remove('show'), 2600); }
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2,7);
const round1 = x => Math.round(x*10)/10;

// ===== 상태 =====
const LS_KEY = 'fitnessPlannerState_v7';
const OLD_KEYS = ['fitnessPlannerState_v6','fitnessPlannerState_v5','fitnessPlannerState'];
const OLD_FOCUS = { legs:'하체', glute:'힙·뒷라인', upper:'상체', back:'등·자세', core:'복부·코어', full:'전신 칼로리', recovery:'회복' };

function defaultLadder(){
  const o = {};
  TRACK_KEYS.forEach(k => { const t = TRACKS[k]; o[k] = { step:t.start, reps:EX_MAP[t.steps[t.start]].base }; });
  return o;
}
const DEFAULT_STATE = () => ({
  v:7,
  profile:{ height:182, start:112, goal:87 },
  weightLog:[],          // {date, weight, at}
  completedDays:{},      // 'YYYY-MM-DD': true (옛 기록과 같은 이름)
  sessions:[],           // {id, date, t, type, min, feel, items, out}
  ladder:defaultLadder(),
  run:{ step:0 }, rope:{ step:0 }, stair:{ step:0 },
  week:[...DEFAULT_WEEK],
  prefs:{ minutes:45, roller:true, stair:true, gymball:true, medball:true, stepbox:true },
  deleted:{},            // 지운 기록 표시 (기기끼리 합칠 때 되살아나지 않게)
  settingsAt:0,
});
let state = DEFAULT_STATE();

function normalize(s){
  const d = DEFAULT_STATE();
  const o = { ...d, ...(s||{}) };
  o.profile = { ...d.profile, ...(o.profile||{}) };
  o.prefs = { ...d.prefs, ...(o.prefs||{}) };
  o.ladder = { ...d.ladder, ...(o.ladder||{}) };
  TRACK_KEYS.forEach(k => {
    const L = o.ladder[k], t = TRACKS[k];
    if (!L || L.step == null || L.step >= t.steps.length) o.ladder[k] = d.ladder[k];
  });
  o.run = { step:Math.min(RUN_STEPS.length-1, +(o.run?.step)||0) };
  o.rope = { step:Math.min(ROPE_STEPS.length-1, +(o.rope?.step)||0) };
  o.stair = { step:Math.min(STAIR_STEPS.length-1, +(o.stair?.step)||0) };
  if (!Array.isArray(o.week) || o.week.length !== 7) o.week = [...DEFAULT_WEEK];
  // 2026-12-27 밀리터리 서킷 추가: 금요일 전신 서킷을 한 번만 밀리터리로 바꿈 (내 정보에서 되돌릴 수 있음)
  if (!o.milAdded) { if (o.week[5] === 'full') o.week = o.week.map((t, i) => i === 5 ? 'military' : t); o.milAdded = true; }
  if (!Array.isArray(o.weightLog)) o.weightLog = [];
  if (!Array.isArray(o.sessions)) o.sessions = [];
  o.completedDays = o.completedDays || {};
  o.deleted = o.deleted || {};
  return o;
}

// 옛 버전(v5·v6) 기록 → 새 형식
function fromOld(old){
  if (!old) return null;
  const o = { profile:{}, weightLog:[], completedDays:{ ...(old.completedDays||{}) }, sessions:[] };
  const p = old.profile || {};
  ['height','start','goal'].forEach(k => { if (p[k] != null && !isNaN(+p[k])) o.profile[k] = +p[k]; });
  (old.weightLog||[]).forEach(w => { if (w && w.date && w.weight != null) o.weightLog.push({ date:w.date, weight:+w.weight, at:0 }); });
  (old.sessions||[]).forEach(s => {
    if (!s || !s.date) return;
    o.sessions.push({ id:'old-' + s.date + '-' + (s.t||0), date:s.date, t:s.t||0, type:'old', min:s.min||0,
      feel:s.diff||'', label:OLD_FOCUS[s.focus] || '예전 운동', items:[] });
  });
  return o;
}

// 두 기록 합치기: 어느 쪽에서 쓴 기록도 사라지지 않게
function mergeStates(a, b){
  if (!b) return normalize(a);
  if (!a) return normalize(b);
  const out = normalize((b.settingsAt||0) > (a.settingsAt||0) ? b : a);
  const deleted = { ...(a.deleted||{}), ...(b.deleted||{}) };
  // 체중: 날짜마다 나중에 쓴 값
  const wm = {};
  [...(a.weightLog||[]), ...(b.weightLog||[])].forEach(w => {
    if (!w || !w.date) return;
    const cur = wm[w.date];
    if (!cur || (w.at||0) >= (cur.at||0)) wm[w.date] = { date:w.date, weight:+w.weight, at:w.at||0 };
  });
  out.weightLog = Object.values(wm).filter(w => !(deleted['w:'+w.date] >= (w.at||0) + 1)).sort((x,y) => x.date < y.date ? -1 : 1);
  // 운동 기록: id로 합치기
  const sm = {};
  [...(a.sessions||[]), ...(b.sessions||[])].forEach(s => { if (s && s.id) sm[s.id] = s; });
  out.sessions = Object.values(sm).filter(s => !deleted['s:'+s.id]).sort((x,y) => (x.t||0) - (y.t||0));
  out.completedDays = { ...(a.completedDays||{}), ...(b.completedDays||{}) };
  Object.keys(out.completedDays).forEach(k => { if (deleted['d:'+k]) delete out.completedDays[k]; });
  out.sessions.forEach(s => { out.completedDays[s.date] = true; });
  out.deleted = deleted;
  out.migrated = a.migrated || b.migrated || false;
  return out;
}

function loadLocal(){
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return normalize(JSON.parse(raw));
    for (const k of OLD_KEYS){
      const r = localStorage.getItem(k);
      if (r) { const conv = fromOld(JSON.parse(r)); return mergeStates(DEFAULT_STATE(), conv); }
    }
  } catch(e){ console.warn(e); }
  return DEFAULT_STATE();
}
function saveLocal(){ try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch(e){} }
let cloudTimer = null;
function save({ settings=false } = {}){
  if (settings) state.settingsAt = Date.now();
  saveLocal();
  clearTimeout(cloudTimer);
  cloudTimer = setTimeout(pushCloud, 800);
}

// ===== Firebase (기존 프로젝트 그대로) =====
const firebaseConfig = {
  apiKey: "AIzaSyDzOPDH7zoEn17ycyevkf8YeTlzGDWOe1U",
  authDomain: "fitness-planner-9d1f3.firebaseapp.com",
  projectId: "fitness-planner-9d1f3",
  storageBucket: "fitness-planner-9d1f3.firebasestorage.app",
  messagingSenderId: "646096770845",
  appId: "1:646096770845:web:a2f5a32aa839362fd673f4"
};
const FB = { ok:false, auth:null, db:null, user:null, status:'local', lastSync:0 };
try {
  if (typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
    FB.auth = firebase.auth(); FB.db = firebase.firestore(); FB.ok = true;
  }
} catch(e){ console.warn('Firebase 초기화 실패 — 이 기기에만 저장', e); }

const userDoc = () => FB.db.collection('users').doc(FB.user.uid);
function setSync(st){ FB.status = st; renderSync(); }

async function pullCloud(){
  if (!FB.user) return;
  setSync('syncing');
  try {
    const snap = await userDoc().get();
    let cloud = snap.exists ? snap.data() : null;
    if (!cloud && !state.migrated) {
      // 처음 로그인: 예전 공용 문서(planner/main) 기록을 한 번 가져와 합친다. 예전 문서는 지우지 않는다.
      try {
        const old = await FB.db.collection('planner').doc('main').get();
        if (old.exists) state = mergeStates(state, fromOld(old.data()));
      } catch(e){ console.warn('예전 기록 읽기 실패', e); }
    }
    state = mergeStates(state, cloud);
    state.migrated = true;
    saveLocal();
    await userDoc().set(JSON.parse(JSON.stringify(state)));
    FB.lastSync = Date.now(); setSync('ok');
    renderAll();
  } catch(e){ console.warn(e); setSync('error'); }
}
async function pushCloud(){
  if (!FB.user) return;
  setSync('syncing');
  try {
    // 다른 기기에서 그사이 저장한 것도 합쳐서 쓴다
    await FB.db.runTransaction(async tx => {
      const ref = userDoc();
      const snap = await tx.get(ref);
      state = mergeStates(state, snap.exists ? snap.data() : null);
      tx.set(ref, JSON.parse(JSON.stringify(state)));
    });
    saveLocal(); FB.lastSync = Date.now(); setSync('ok');
  } catch(e){ console.warn(e); setSync('error'); }
}
async function login(){
  if (!FB.ok) { toast('인터넷 연결을 확인해 주세요'); return; }
  const provider = new firebase.auth.GoogleAuthProvider();
  try { await FB.auth.signInWithPopup(provider); }
  catch(e){
    if (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment') {
      try { await FB.auth.signInWithRedirect(provider); } catch(e2){ toast('로그인 실패: ' + e2.code); }
    } else if (e.code !== 'auth/popup-closed-by-user' && e.code !== 'auth/cancelled-popup-request') {
      toast(e.code === 'auth/unauthorized-domain' ? '이 주소가 Firebase 로그인 허용 목록에 없어요' : '로그인 실패: ' + e.code);
    }
  }
}
async function logout(){
  if (!FB.ok) return;
  if (!confirm('로그아웃할까요? 이 기기의 기록은 그대로 남아요.')) return;
  await FB.auth.signOut();
}
if (FB.ok) {
  FB.auth.onAuthStateChanged(u => {
    FB.user = u || null;
    if (u) pullCloud(); else setSync('local');
    renderAll();
  });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && FB.user && !P.active) pullCloud(); });
}

// ===== 체중 =====
function weights(){ return [...state.weightLog].sort((a,b) => a.date < b.date ? -1 : 1); }
function currentWeight(){ const w = weights(); return w.length ? w[w.length-1].weight : state.profile.start; }
function saveWeight(v, date = today()){
  const w = parseFloat(v);
  if (isNaN(w) || w < 30 || w > 250) { toast('체중을 확인해 주세요'); return false; }
  state.weightLog = state.weightLog.filter(x => x.date !== date);
  state.weightLog.push({ date, weight:round1(w), at:Date.now() });
  delete state.deleted['w:'+date];
  save(); toast(`${round1(w)}kg 저장했어요`); return true;
}
function deleteWeight(date){
  if (!confirm(`${fmtDate(date)} 체중 기록을 지울까요?`)) return;
  const w = state.weightLog.find(x => x.date === date);
  state.weightLog = state.weightLog.filter(x => x.date !== date);
  state.deleted['w:'+date] = (w?.at||0) + 1;
  save(); renderAll();
}

// ===== 운동 짜기 =====
function typeOf(date){ return state.week[parseDate(date).getDay()]; }
let ui = { tab:'today', typeOverride:null, minutes:null, outMode:null, cal:null, swap:{} };
function todayType(){ return ui.typeOverride || typeOf(today()); }

function ladderEx(track){
  const L = state.ladder[track], t = TRACKS[track];
  if (ui.swap[track] != null) return { ex:EX_MAP[t.steps[ui.swap[track]]], step:ui.swap[track], reps:EX_MAP[t.steps[ui.swap[track]]].base, swapped:true };
  return { ex:EX_MAP[t.steps[L.step]], step:L.step, reps:L.reps };
}
const repSec = (e, reps) => e.unit === 'sec' ? reps * (e.side ? 2 : 1) : reps * 4 * (e.side ? 2 : 1);
function timedList(ids, sec, phase){ return ids.map(id => ({ kind:'timed', ex:id, sec:sec || EX_MAP[id].base, phase })); }
function sideTimed(id, sec, phase){
  const e = EX_MAP[id];
  return e.side ? [{ kind:'timed', ex:id, sec, phase, sideLabel:'왼쪽' }, { kind:'timed', ex:id, sec, phase, sideLabel:'오른쪽' }]
                : [{ kind:'timed', ex:id, sec, phase }];
}

// 가진 도구에 따라 그날 단계표 바꾸기
function dayTracks(type){
  let tr = [...(DAY_TYPES[type].tracks || [])];
  Object.entries(GEAR).forEach(([g, G]) => { if (state.prefs[g]) G.swaps.forEach(([t, from, to]) => { if (t === type) tr = tr.map(x => x === from ? to : x); }); });
  return tr;
}
function cardioList(){ const l = [...CARDIO]; Object.entries(GEAR).forEach(([g, G]) => { if (state.prefs[g] && G.cardio) l.splice(2, 0, G.cardio); }); return l; }
function stretchList(){ const l = [...STRETCH]; if (state.prefs.gymball) l.splice(3, 0, 'gbstretch'); return l; }
function gearTag(tracks){ const g = [...new Set(tracks.map(t => TRACKS[t].gear).filter(Boolean))].map(k => GEAR[k].n); return g.length ? `맨몸 + ${g.join('·')}` : '맨몸 · 도구 없음'; }
// 밖 유산소가 정한 시간보다 짧으면 빠르게 걷기로 채운다 (스트레칭 앞에)
function fillWalk(plan, minutes, when){
  const cur = plan.steps.reduce((a, st) => a + (st.sec || 0), 0);
  const gap = Math.floor((minutes*60 - cur) / 60);
  if (gap < 5) return;
  const at = plan.steps.findIndex(st => st.phase === '마무리 스트레칭');
  plan.steps.splice(at < 0 ? plan.steps.length : at, 0, { kind:'interval', sec:gap*60, phase:`${when} 빠르게 걷기`, big:'걷기' });
  plan.moves.splice(plan.moves.length-1, 0, { label:`빠르게 걷기 ${gap}분`, sub:'시간 채우기 · 건너뛰어도 돼요', val:gap, unit:'분' });
}
function buildPlan(type, minutes, outMode){
  const T = DAY_TYPES[type];
  const plan = { type, minutes, steps:[], moves:[], tag:'맨몸 · 도구 없음', title:'', sub:'' };
  const warm = timedList(WARMUP.slice(0, minutes >= 45 ? 6 : 5), 40, '준비운동');
  const stretch = stretchList().slice(0, minutes >= 60 ? 6 : 4).flatMap(id => sideTimed(id, 30, '마무리 스트레칭'));
  if (state.prefs.roller && type !== 'rest') stretch.push({ kind:'timed', ex:'roller', sec:60, phase:'마무리 스트레칭' });
  const cardioMin = minutes >= 60 ? 12 : minutes >= 45 ? 8 : 4;
  const cardioBlock = n => {
    const out = []; let s = 0, i = 0;
    while (s < n*60) { const CL = cardioList(); out.push({ kind:'timed', ex:CL[i % CL.length], sec:45, phase:'땀 빼기 (소음 없는 유산소)' }); out.push({ kind:'rest', sec:15, phase:'땀 빼기 (소음 없는 유산소)' }); s += 60; i++; }
    out.pop(); return out;
  };

  if (T.recovery) {
    plan.tag = '쉬어 가는 날'; plan.title = '걷기 + 스트레칭';
    const walk = Math.max(10, minutes - 12);
    plan.steps.push({ kind:'timed', ex:'march', sec:walk*60, phase:'가볍게 걷기', note:'밖에서 걸어도, 집에서 제자리 걷기도 좋아요' });
    plan.steps.push(...timedList(['catcow','worldgreat'], 45, '스트레칭'));
    plan.steps.push(...[...stretchList(), 'childpose'].filter((v,i,a)=>a.indexOf(v)===i).flatMap(id => sideTimed(id, 40, '스트레칭')));
    if (state.prefs.roller) plan.steps.push({ kind:'timed', ex:'roller', sec:90, phase:'스트레칭' });
    plan.moves = [{ label:`가볍게 걷기 ${walk}분`, sub:'밖이나 제자리', val:walk, unit:'분' }, { label:'온몸 스트레칭', sub:`${stretchList().length + 3}가지 동작`, val:10, unit:'분' }];
  }
  else if (T.outdoor) {
    const mode = outMode || 'run';
    plan.mode = mode;
    if (mode === 'run') {
      const R = RUN_STEPS[state.run.step];
      plan.tag = '밖에서 · 러닝'; plan.title = R.n;
      plan.steps.push({ kind:'timed', ex:'march', sec:300, phase:'준비: 빠르게 걷기', big:'걷기' });
      for (let i=0;i<R.rep;i++){
        plan.steps.push({ kind:'interval', sec:R.run*60, phase:`달리기 ${i+1}/${R.rep}`, big:'뛰기', hot:true });
        if (R.walk && i < R.rep-1) plan.steps.push({ kind:'interval', sec:R.walk*60, phase:`걷기 ${i+1}/${R.rep-1}`, big:'걷기' });
      }
      plan.steps.push({ kind:'timed', ex:'march', sec:300, phase:'마무리: 천천히 걷기', big:'걷기' });
      plan.steps.push(...['quadst','hamst','calfst'].flatMap(id => sideTimed(id, 30, '마무리 스트레칭')));
      plan.moves = [{ label:'빠르게 걷기', sub:'준비', val:5, unit:'분' }, { label:R.n, sub:`러닝 ${state.run.step+1}단계`, val:R.rep*(R.run+R.walk)-R.walk, unit:'분', ladder:[state.run.step, RUN_STEPS.length] }, { label:'걷기 + 스트레칭', sub:'마무리', val:8, unit:'분' }];
      plan.outStep = { kind:'run', step:state.run.step };
      fillWalk(plan, minutes, '달리기 끝나고');
    } else if (mode === 'rope') {
      const R = ROPE_STEPS[state.rope.step];
      plan.tag = '밖에서 · 줄넘기'; plan.title = R.n;
      plan.steps.push(...timedList(['march','armcircle','hipcircle','calfst'].slice(0,4), 45, '준비운동'));
      for (let i=0;i<R.rep;i++){
        plan.steps.push({ kind:'interval', sec:R.on, phase:`줄넘기 ${i+1}/${R.rep}`, big:'넘기', hot:true });
        if (i < R.rep-1) plan.steps.push({ kind:'interval', sec:R.off, phase:'숨 고르기', big:'쉬기' });
      }
      plan.steps.push(...['quadst','calfst','hamst'].flatMap(id => sideTimed(id, 30, '마무리 스트레칭')));
      plan.moves = [{ label:'준비운동', sub:'걷기·관절 풀기', val:3, unit:'분' }, { label:R.n, sub:`줄넘기 ${state.rope.step+1}단계`, val:Math.round((R.on*R.rep + R.off*(R.rep-1))/60), unit:'분', ladder:[state.rope.step, ROPE_STEPS.length] }, { label:'스트레칭', sub:'마무리', val:3, unit:'분' }];
      plan.outStep = { kind:'rope', step:state.rope.step };
      fillWalk(plan, minutes, '줄넘기 끝나고');
    } else if (mode === 'stair') {
      const R = STAIR_STEPS[state.stair.step];
      plan.tag = '천국의 계단'; plan.title = R.n;
      plan.steps.push(...timedList(['march','hipcircle','calfst'], 60, '준비운동'));
      const total = R.min*60;
      if (!R.fast) plan.steps.push({ kind:'interval', sec:total, phase:'천국의 계단', big:'오르기', hot:true });
      else {
        const easy = Math.floor((total - R.fast*60) / (R.fast+1));
        for (let i=0;i<R.fast;i++){
          plan.steps.push({ kind:'interval', sec:easy, phase:`천국의 계단 ${i+1}/${R.fast}`, big:'편하게' });
          plan.steps.push({ kind:'interval', sec:60, phase:`빠르게 ${i+1}/${R.fast}`, big:'빠르게', hot:true });
        }
        plan.steps.push({ kind:'interval', sec:total - R.fast*60 - easy*R.fast, phase:'천국의 계단 마무리', big:'편하게' });
      }
      plan.steps.push(...['quadst','hamst','calfst'].flatMap(id => sideTimed(id, 30, '마무리 스트레칭')));
      plan.moves = [{ label:'준비운동', sub:'걷기·관절 풀기', val:3, unit:'분' }, { label:R.n, sub:`천국의 계단 ${state.stair.step+1}단계`, val:R.min, unit:'분', ladder:[state.stair.step, STAIR_STEPS.length] }, { label:'스트레칭', sub:'마무리', val:3, unit:'분' }];
      plan.outStep = { kind:'stair', step:state.stair.step };
      { const cur = plan.steps.reduce((a, st) => a + (st.sec || 0), 0), gap = Math.floor((minutes*60 - cur) / 60);
        if (gap >= 5) { const at = plan.steps.findIndex(st => st.phase === '마무리 스트레칭'); plan.steps.splice(at, 0, ...cardioBlock(gap));
          plan.moves.splice(plan.moves.length-1, 0, { label:`맨몸 유산소 ${gap}분`, sub:'점프 없이 · 시간 채우기', val:gap, unit:'분' }); } }
    } else {
      plan.tag = '집에서 · 소음 없는 유산소'; plan.title = '점프 없이 땀 빼기';
      const n = Math.max(15, minutes - 8);
      plan.steps.push(...warm, ...cardioBlock(n), ...stretch);
      plan.moves = cardioList().map(id => ({ label:EX_MAP[id].n, sub:'45초 하고 15초 쉬기', val:null, ex:id }));
      plan.moves.unshift({ label:`${n}분 동안 돌아가며`, sub:`아래 ${cardioList().length}가지 동작`, val:n, unit:'분', head:true });
      plan.outStep = { kind:'indoor' };
    }
  }
  else if (T.military) {
    const rounds = minutes >= 60 ? 6 : minutes >= 45 ? 4 : 3;
    const list = MILITARY.map(m => m.track ? { track:m.track, ex:ladderEx(m.track).ex.id } : { ex:m.ex });
    plan.tag = '맨몸 · 군대식 PT'; plan.title = `${list.length}가지 동작 × ${rounds}바퀴`;
    plan.steps.push(...warm);
    for (let r=1;r<=rounds;r++){
      list.forEach((m, i) => {
        plan.steps.push({ kind:'timed', ex:m.ex, sec:45, phase:`밀리터리 서킷 · ${r}/${rounds}바퀴`, track:m.track, circuit:true, round:r });
        plan.steps.push({ kind:'rest', sec: i === list.length-1 ? 60 : 15, phase:`밀리터리 서킷 · ${r}/${rounds}바퀴` });
      });
    }
    plan.steps.pop();
    plan.steps.push(...stretch);
    plan.moves = list.map(m => { const e = EX_MAP[m.ex]; const L = m.track ? state.ladder[m.track] : null;
      return { ex:m.ex, track:m.track, label:e.n, sub:m.track ? `${TRACKS[m.track].n} ${L.step+1}단계` : '군대식 PT', val:45, unit:'초', ladder:m.track ? [L.step, TRACKS[m.track].steps.length] : null }; });
    plan.rounds = rounds;
  }
  else if (T.circuit) {
    const rounds = minutes >= 60 ? 7 : minutes >= 45 ? 5 : 3;
    const CT = dayTracks(type); plan.tag = gearTag(CT);
    plan.title = `${CT.length}가지 동작 × ${rounds}바퀴`;
    plan.steps.push(...warm);
    for (let r=1;r<=rounds;r++){
      CT.forEach((tr, i) => {
        const { ex } = ladderEx(tr);
        plan.steps.push({ kind:'timed', ex:ex.id, sec:40, phase:`전신 서킷 · ${r}바퀴째`, track:tr, circuit:true, round:r });
        plan.steps.push({ kind:'rest', sec: i === CT.length-1 ? 60 : 20, phase:`전신 서킷 · ${r}바퀴째` });
      });
    }
    plan.steps.pop();
    if (cardioMin) plan.steps.push(...cardioBlock(Math.round(cardioMin/2)));
    plan.steps.push(...stretch);
    plan.moves = CT.map(tr => { const L = ladderEx(tr); return { track:tr, ex:L.ex.id, label:L.ex.n, sub:`${TRACKS[tr].n} ${L.step+1}단계`, val:40, unit:'초', ladder:[L.step, TRACKS[tr].steps.length] }; });
    plan.rounds = rounds;
  }
  else {
    const tracks = dayTracks(type); if (minutes >= 60 && T.extra && !tracks.includes(T.extra)) tracks.push(T.extra);
    plan.tag = gearTag(tracks);
    const sets = minutes >= 45 ? 4 : 3;
    plan.title = `${tracks.length}가지 동작 × ${sets}세트`;
    plan.steps.push(...warm);
    tracks.forEach((tr, ti) => {
      const L = ladderEx(tr);
      for (let s=1;s<=sets;s++){
        plan.steps.push({ kind:L.ex.unit === 'sec' ? 'hold' : 'reps', ex:L.ex.id, target:L.reps, sec:L.ex.unit === 'sec' ? L.reps : 0, track:tr, set:s, sets, phase:`본운동 · 동작 ${ti+1}/${tracks.length}` });
        if (!(s === sets && ti === tracks.length-1)) plan.steps.push({ kind:'rest', sec: s === sets ? 75 : 60, phase:'쉬는 시간' });
      }
    });
    if (cardioMin) plan.steps.push(...cardioBlock(cardioMin));
    plan.steps.push(...stretch);
    plan.moves = tracks.map(tr => { const L = ladderEx(tr); return { track:tr, ex:L.ex.id, label:L.ex.n, sub:`${TRACKS[tr].n} ${L.step+1}단계`, val:L.reps, unit:L.ex.unit === 'sec' ? '초' : '회', side:L.ex.side, sets, ladder:[L.step, TRACKS[tr].steps.length], swapped:L.swapped }; });
    plan.sets = sets;
  }
  // 걸리는 시간
  plan.totalSec = plan.steps.reduce((sum, st) => sum + (st.kind === 'reps' ? repSec(EX_MAP[st.ex], st.target) : (st.sec || 0) * (st.kind === 'hold' && EX_MAP[st.ex].side ? 2 : 1)), 0);
  if (!plan.title) plan.title = T.n;
  return plan;
}
// 밖 유산소: 평소엔 러닝·줄넘기(·천국의 계단)를 번갈아, 비·눈 버튼이면 집에서
function outModes(){ return state.prefs.stair ? ['run','rope','stair'] : ['run','rope']; }
function autoOutMode(){
  const modes = outModes();
  const last = [...state.sessions].filter(s => s.out && modes.includes(s.out.kind) && s.date < today()).sort((a,b)=>(a.t||0)-(b.t||0)).pop();
  if (!last) return modes[0];
  return modes[(modes.indexOf(last.out.kind) + 1) % modes.length];
}
function currentOutMode(){ if (ui.rain) return (ui.rainPick === 'stair' || (!ui.rainPick && state.prefs.stair)) && state.prefs.stair ? 'stair' : 'indoor'; return (ui.outMode && outModes().includes(ui.outMode)) ? ui.outMode : autoOutMode(); }
function currentPlan(){ return buildPlan(todayType(), ui.minutes || state.prefs.minutes, currentOutMode()); }

// ===== 통계 =====
function doneOn(date){ return !!state.completedDays[date] || state.sessions.some(s => s.date === date); }
function streak(){
  let d = today(), n = 0;
  if (!doneOn(d)) d = addDays(d, -1);
  while (doneOn(d)) { n++; d = addDays(d, -1); }
  return n;
}
function weekInfo(){
  const mon = getMonday(today());
  let days = 0, sec = 0;
  for (let i=0;i<7;i++){ const k = addDays(mon, i); if (doneOn(k)) days++; }
  state.sessions.forEach(s => { if (s.date >= mon && s.date <= addDays(mon,6)) sec += (s.min||0)*60; });
  return { mon, days, min:Math.round(sec/60) };
}

// ===== 화면: 오늘 =====
function renderToday(){
  const t = today(), d = parseDate(t), type = todayType(), T = DAY_TYPES[type];
  const plan = currentPlan(); ui.plan = plan;
  const wk = weekInfo(), st = streak();
  const todaySessions = state.sessions.filter(s => s.date === t);
  $('todayDate').textContent = `${d.getMonth()+1}월 ${d.getDate()}일 ${DAYS[d.getDay()]}요일`;
  $('streak').innerHTML = st ? `🔥 <b>${st}</b>일째` : '오늘 첫날!';
  const headWord = type === 'rest' ? '쉬어 가는' : T.outdoor ? ({ run:'달리는', rope:'줄넘기', stair:'계단 오르는', indoor:'집에서 땀 빼는' })[plan.mode] : `${T.short} 운동`;
  $('todayHead').innerHTML = `오늘은<br><em>${headWord}</em> 날`;
  $('todaySub').textContent = `이번 주 ${wk.days}일 운동했어요${wk.min ? ` · ${wk.min}분` : ''}`;

  // 이번 주 칸
  let wh = '';
  for (let i=0;i<7;i++){
    const k = addDays(wk.mon, i), dd = parseDate(k), done = doneOn(k), isT = k === t;
    const ty = (isT ? type : typeOf(k));
    wh += `<div class="d ${done ? 'done' : ''} ${isT ? 'today' : ''} ${ty === 'rest' && !done ? 'rest' : ''}"><span>${DAYS[dd.getDay()]}</span><i></i><small>${DAY_TYPES[ty].short}</small></div>`;
  }
  $('weekStrip').innerHTML = wh;

  // 오늘 완료 알림
  $('doneBanner').innerHTML = todaySessions.length ? `<div class="done-banner"><b>오늘 운동 완료!</b> ${todaySessions.map(s => `${sessionLabel(s)} ${s.min}분`).join(' · ')}<span>한 번 더 하고 싶으면 아래에서 시작하세요</span></div>` : '';

  // 운동 카드
  const mins = ui.minutes || state.prefs.minutes;
  let h = `<span class="tag ${T.outdoor ? 'orange' : ''}">${esc(plan.tag)}</span>
    <div class="ctitle">${esc(plan.title)}</div>
    <div class="cmeta">약 ${Math.round(plan.totalSec/60)}분 · ${T.desc}</div>
    <div class="chips" role="group" aria-label="운동 시간">${[30,45,60].map(m => `<button class="chip ${m === mins ? 'on' : ''}" data-min="${m}">${m}분</button>`).join('')}</div>`;
  if (T.outdoor) {
    const mode = plan.mode;
    const labels = { run:'🏃 러닝', rope:'➰ 줄넘기', stair:'🪜 천국의 계단' };
    if (!ui.rain) h += `<div class="seg" role="group" aria-label="오늘 할 운동">${outModes().map(k => `<button class="${k === mode ? 'on' : ''}" data-mode="${k}">${labels[k]}</button>`).join('')}</div>`;
    else if (state.prefs.stair) h += `<div class="seg" role="group" aria-label="집에서 할 운동">${[['stair','🪜 천국의 계단'],['indoor','🏠 맨몸 유산소']].map(([k,l]) => `<button class="${k === mode ? 'on' : ''}" data-rain="${k}">${l}</button>`).join('')}</div>`;
    h += `<button class="rain ${ui.rain ? 'on' : ''}" id="btnRain" aria-pressed="${!!ui.rain}">${ui.rain ? '☔ 오늘은 집에서 해요 · 다시 밖으로' : '☔ 비·눈 와요 (집에서 하기)'}</button>`;
    if (ui.rain && mode === 'indoor') h += `<div class="hint">점프 없이 아래층 소음 걱정 없는 동작만 나와요</div>`;
  }
  h += `<div class="moves">` + plan.moves.map((m, i) => {
    const lad = m.ladder ? `<div class="ladder">${Array.from({length:m.ladder[1]}, (_, j) => `<u class="${j <= m.ladder[0] ? 'on' : ''}"></u>`).join('')}</div>` : '';
    const right = m.val != null ? `<div class="reps">${m.val}<small>${m.unit}${m.side ? ' · 한쪽씩' : ''}${m.sets ? ` × ${m.sets}` : ''}</small></div>` : '';
    const clickable = m.ex ? `data-ex="${m.ex}"` : '';
    return `<div class="mv ${m.ex ? 'tap' : ''} ${m.head ? 'head' : ''}" ${clickable}><div class="n">${m.head ? '⏱' : i + (plan.moves[0]?.head ? 0 : 1)}</div><div class="t"><b>${esc(m.label)}${m.swapped ? ' <em class="swap">쉬운 단계로 바꿈</em>' : ''}</b><small>${esc(m.sub)}${m.ex ? ' · 방법 보기' : ''}</small>${lad}</div>${right}</div>`;
  }).join('') + `</div>`;
  h += `<button class="start" id="btnStart">시작하기</button>
    <div class="alt"><button id="btnOther">다른 운동하기</button><button id="btnNoTimer">타이머 없이 기록</button></div>`;
  if (ui.typeOverride) h += `<button class="linkish" id="btnBack">원래 오늘 계획(${DAY_TYPES[typeOf(t)].n})으로</button>`;
  $('todayCard').innerHTML = h;
  $('todayCard').querySelectorAll('[data-min]').forEach(b => b.onclick = () => { ui.minutes = +b.dataset.min; renderToday(); });
  $('todayCard').querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { ui.outMode = b.dataset.mode; renderToday(); });
  $('todayCard').querySelectorAll('[data-rain]').forEach(b => b.onclick = () => { ui.rainPick = b.dataset.rain; renderToday(); });
  if ($('btnRain')) $('btnRain').onclick = () => { ui.rain = !ui.rain; renderToday(); };
  $('todayCard').querySelectorAll('[data-ex]').forEach(b => b.onclick = () => openEx(b.dataset.ex));
  $('btnStart').onclick = () => startPlayer(plan);
  $('btnOther').onclick = openTypeSheet;
  $('btnNoTimer').onclick = () => quickDone(plan);
  if ($('btnBack')) $('btnBack').onclick = () => { ui.typeOverride = null; ui.swap = {}; renderToday(); };

  // 체중
  const cw = currentWeight(), p = state.profile, todayW = state.weightLog.find(w => w.date === t);
  const lost = round1(p.start - cw), pct = Math.max(0, Math.min(100, (p.start - cw) / (p.start - p.goal) * 100 || 0));
  $('weightCard').innerHTML = `
    <div class="wt-main">
      <div class="lbl">${todayW ? '오늘 체중' : '오늘 체중 적기'}</div>
      <div class="wt-input"><input id="wIn" type="number" inputmode="decimal" step="0.1" placeholder="${cw}" value="${todayW ? todayW.weight : ''}" aria-label="오늘 체중 kg"><span>kg</span><button id="wSave">저장</button></div>
      <div class="lbl ${lost > 0 ? 'good' : ''}">${lost > 0 ? `시작보다 −${lost}kg` : lost < 0 ? `시작보다 +${-lost}kg` : `시작 ${p.start}kg`}</div>
    </div>
    ${ringSVG(pct, `${Math.round(pct)}%`, `목표 ${p.goal}`)}`;
  $('wSave').onclick = () => { if (saveWeight($('wIn').value)) renderAll(); };
  $('wIn').onkeydown = e => { if (e.key === 'Enter') $('wSave').click(); };

  $('loginNudge').innerHTML = (!FB.user) ? `<div class="nudge"><div><b>로그인하면 기록이 안전해요</b><span>폰을 바꾸거나 PC에서 열어도 같은 기록</span></div><button id="nudgeLogin">구글 로그인</button></div>` : '';
  if ($('nudgeLogin')) $('nudgeLogin').onclick = login;
}
function ringSVG(pct, big, small){
  const C = 2*Math.PI*31, on = C * pct/100;
  return `<svg class="ring" viewBox="0 0 74 74" role="img" aria-label="목표까지 ${big}"><circle cx="37" cy="37" r="31" stroke="var(--line)" stroke-width="8" fill="none"/>
    <circle cx="37" cy="37" r="31" stroke="var(--lime)" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="${on} ${C}" transform="rotate(-90 37 37)"/>
    <text x="37" y="36" text-anchor="middle" class="ring-big">${big}</text><text x="37" y="50" text-anchor="middle" class="ring-small">${small}</text></svg>`;
}
function sessionLabel(s){
  if (s.type === 'old') return s.label || '예전 운동';
  if (s.type === 'out') return ({ run:'러닝', rope:'줄넘기', stair:'천국의 계단' })[s.out?.kind] || '집 유산소';
  return DAY_TYPES[s.type]?.short || '운동';
}

// ===== 시트(아래에서 올라오는 창) =====
function openSheet(html){ $('sheetBody').innerHTML = html; $('sheet').classList.add('open'); document.body.classList.add('lock'); }
function closeSheet(){ $('sheet').classList.remove('open'); if (!P.active) document.body.classList.remove('lock'); }
function openTypeSheet(){
  const cur = todayType();
  openSheet(`<h3>오늘 무엇을 할까요?</h3><div class="type-list">` + Object.entries(DAY_TYPES).map(([k,T]) =>
    `<button class="type-row ${k === cur ? 'on' : ''}" data-type="${k}"><b>${T.n}</b><span>${T.desc}</span></button>`).join('') + `</div>`);
  $('sheetBody').querySelectorAll('[data-type]').forEach(b => b.onclick = () => {
    ui.typeOverride = b.dataset.type === typeOf(today()) ? null : b.dataset.type; ui.swap = {}; closeSheet(); renderToday(); window.scrollTo({top:0});
  });
}
function openEx(id, opts = {}){
  const e = EX_MAP[id]; if (!e) return;
  const tr = TRACK_KEYS.find(k => TRACKS[k].steps.includes(id));
  const stepIdx = tr ? TRACKS[tr].steps.indexOf(id) : -1;
  const unit = e.unit === 'sec' ? `${e.base}초부터 ${e.top}초까지` : `${e.base}회부터 ${e.top}회까지`;
  let h = `<div class="ex-fig">${poseSVG(e.pose)}</div>
    <div class="ex-step">${tr ? `${TRACKS[tr].n} ${stepIdx+1}단계 · ${TRACKS[tr].part}` : ''}</div>
    <h3>${esc(e.n)}</h3>
    ${tr && e.inc ? `<div class="ex-unit">${unit}${e.side ? ' (한쪽씩)' : ''}</div>` : ''}
    <ol class="how">${e.how.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
    <div class="miss"><b>조심</b> ${esc(e.miss)}</div>
    <a class="yt" href="https://www.youtube.com/results?search_query=${encodeURIComponent(e.yt)}" target="_blank" rel="noopener noreferrer">▶ 유튜브에서 "${esc(e.yt)}" 영상 보기</a>`;
  if (tr && opts.setStep) {
    const isCur = state.ladder[tr].step === stepIdx;
    h += isCur ? `<div class="hint center">지금 하고 있는 단계예요</div>` : `<button class="btn-line full" id="setStep">이 단계부터 하기</button>`;
  }
  openSheet(h);
  if ($('setStep')) $('setStep').onclick = () => {
    state.ladder[tr] = { step:stepIdx, reps:e.base }; save({settings:true}); closeSheet(); renderAll(); toast(`${TRACKS[tr].n}: '${e.n}'부터 할게요`);
  };
}

// ===== 운동 진행 (플레이어) =====
const P = { active:false, plan:null, i:0, end:0, remain:0, paused:false, iv:null, startAt:0, results:{}, hard:{}, audio:null, lock:null, adjust:null };
function beep(f=880, d=0.15, v=0.25){ try { const a = P.audio; if (!a) return; const o = a.createOscillator(), g = a.createGain(); o.frequency.value = f; g.gain.value = v; o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + d); } catch(e){} }
const buzz = p => { try { navigator.vibrate?.(p); } catch(e){} };
async function wake(){ try { P.lock = await navigator.wakeLock?.request('screen'); } catch(e){ P.lock = null; } }

function startPlayer(plan){
  try { P.audio = P.audio || new (window.AudioContext || window.webkitAudioContext)(); P.audio.resume?.(); } catch(e){}
  Object.assign(P, { active:true, plan:JSON.parse(JSON.stringify(plan)), i:0, paused:false, startAt:Date.now(), results:{}, hard:{}, adjust:null });
  wake(); document.body.classList.add('lock');
  $('player').classList.add('open');
  startStep();
}
function step(){ return P.plan.steps[P.i]; }
function startStep(){
  const s = step(); P.adjust = null;
  clearInterval(P.iv);
  if (!s) return finishPlayer(true);
  if (s.kind === 'reps') { P.end = 0; }
  else { const mult = s.kind === 'hold' && EX_MAP[s.ex]?.side ? 1 : 1; P.remain = s.sec * mult; P.end = Date.now() + P.remain*1000; P.paused = false; P.iv = setInterval(tick, 200); P.lastBeep = null; }
  if (s.kind === 'interval') { beep(s.hot ? 1100 : 660, 0.35, 0.35); buzz(s.hot ? [300,100,300] : [500]); }
  renderPlayer();
}
function tick(){
  if (P.paused) return;
  const s = step(); P.remain = (P.end - Date.now())/1000;
  const r = Math.ceil(P.remain);
  if (r <= 3 && r > 0 && P.lastBeep !== r) { P.lastBeep = r; beep(660, 0.1); }
  if (P.remain <= 0) {
    beep(990, 0.25);
    if (s.kind === 'hold') record(s, s.target);
    next(); return;
  }
  updateClock();
}
function next(){ P.i++; startStep(); }
function prev(){ if (P.i > 0) { P.i--; startStep(); } }
function togglePause(){
  const s = step(); if (s.kind === 'reps') return;
  if (P.paused) { P.end = Date.now() + P.remain*1000; P.paused = false; }
  else { P.remain = (P.end - Date.now())/1000; P.paused = true; }
  renderPlayer();
}
function addRest(sec){ P.end += sec*1000; P.remain += sec; updateClock(); }
function record(s, val){
  if (!s.track) return;
  const r = P.results[s.track] = P.results[s.track] || { track:s.track, ex:s.ex, target:s.target, sets:[] };
  if (r.ex !== s.ex) { r.ex2 = s.ex; }
  r.sets.push(val);
}
function tooHard(){
  const s = step(); if (!s.track) return;
  P.hard[s.track] = true;
  const t = TRACKS[s.track], orig = s.ex, cur = t.steps.indexOf(orig);
  let msg;
  if (cur > 0) {
    const easier = EX_MAP[t.steps[cur-1]], reps = Math.min(easier.top, easier.base + easier.inc*2);
    P.plan.steps.forEach((x, j) => { if (j >= P.i && x.track === s.track && x.ex === orig) { x.ex = easier.id; x.target = reps; if (x.kind === 'hold') x.sec = reps; } });
    msg = `남은 세트는 '${easier.n}' ${reps}${easier.unit === 'sec' ? '초' : '회'}로 바꿨어요`;
  } else {
    const nt = Math.max(3, Math.round(s.target * 0.7));
    P.plan.steps.forEach((x, j) => { if (j >= P.i && x.track === s.track) { x.target = nt; if (x.kind === 'hold') x.sec = nt; } });
    msg = `남은 세트는 ${nt}${EX_MAP[orig].unit === 'sec' ? '초' : '회'}로 줄였어요`;
  }
  toast(msg); startStep();
}
function quitPlayer(){
  const done = Object.values(P.results).some(r => r.sets.length) || (Date.now() - P.startAt) > 5*60*1000;
  if (!confirm(done ? '여기까지 하고 끝낼까요? 한 만큼 기록돼요.' : '운동을 그만할까요?')) return;
  if (done) finishPlayer(false); else closePlayer();
}
function closePlayer(){
  clearInterval(P.iv); P.active = false;
  try { P.lock?.release(); } catch(e){} P.lock = null;
  $('player').classList.remove('open'); document.body.classList.remove('lock');
  renderAll();
}
function renderPlayer(){
  const s = step(), steps = P.plan.steps;
  const e = s.ex ? EX_MAP[s.ex] : null;
  const pct = P.i / steps.length * 100;
  const isRest = s.kind === 'rest', isInt = s.kind === 'interval';
  const nextS = steps.slice(P.i+1).find(x => x.kind !== 'rest');
  let center = '', main = '', subs = '';
  const label = s.sideLabel ? ` · ${s.sideLabel}` : '';
  if (isRest) {
    center = `<div class="p-rest">쉬는 시간</div><div class="p-clock" id="pClock">${fmtClock(P.remain)}</div>
      ${nextS ? `<div class="p-next">다음 <b>${esc(EX_MAP[nextS.ex]?.n || nextS.big || '')}</b>${nextS.target ? ` ${nextS.target}${EX_MAP[nextS.ex].unit === 'sec' ? '초' : '회'}` : ''}${nextS.set ? ` (${nextS.set}/${nextS.sets}세트)` : ''}</div>` : ''}`;
    main = `<button class="p-main" id="pSkip">바로 시작</button>`;
    subs = `<button id="pAdd">+15초</button><button id="pPause">${P.paused ? '계속' : '멈춤'}</button>`;
  } else if (isInt) {
    center = `<div class="p-big ${s.hot ? 'hot' : ''}">${esc(s.big)}</div><div class="p-clock big" id="pClock">${fmtClock(P.remain)}</div>
      ${nextS ? `<div class="p-next">다음 <b>${esc(nextS.big || EX_MAP[nextS.ex]?.n || '')}</b></div>` : ''}<div class="hint center">화면을 켜 두면 바뀔 때마다 소리·진동으로 알려 줘요</div>`;
    main = `<button class="p-main ${P.paused ? '' : 'ghost'}" id="pPause">${P.paused ? '계속하기' : '잠깐 멈춤'}</button>`;
    subs = `<button id="pPrev">이전</button><button id="pSkip">건너뛰기</button>`;
  } else {
    const unitTxt = e.unit === 'sec' ? '초' : '회';
    const top = `<div class="p-step">${s.track ? `${TRACKS[s.track].n} ${TRACKS[s.track].steps.indexOf(e.id)+1}단계` : esc(s.big || '')}${label}</div>
      <div class="p-name">${esc(e.n)}</div>
      <button class="p-how" id="pHow">${esc(e.how[0])} <u>방법 보기</u></button>
      <div class="p-fig">${poseSVG(e.pose)}</div>`;
    if (s.kind === 'reps') {
      const val = P.adjust ?? s.target;
      center = top + `<div class="p-count"><div class="num">${val}</div><div class="of">${P.adjust != null ? '실제로 한 횟수' : `회${e.side ? ' · 한쪽씩' : ''} 하고 아래 버튼을 누르세요`}</div></div>
        ${P.adjust != null ? `<div class="stepper"><button id="pMinus" aria-label="하나 빼기">−</button><button id="pPlus" aria-label="하나 더하기">+</button></div>` : ''}
        <div class="sets">${Array.from({length:s.sets}, (_, j) => `<i class="${j+1 < s.set ? 'on' : j+1 === s.set ? 'now' : ''}">${j+1}</i>`).join('')}</div>`;
      main = `<button class="p-main" id="pDone">${val}회 했어요 ✓</button>`;
      subs = P.adjust != null ? `<button id="pCancelAdj">취소</button>` : `<button id="pHard">너무 힘들어요</button><button id="pFew">몇 개만 했어요</button><button id="pSkip">건너뛰기</button>`;
    } else {
      center = top + `<div class="p-clock" id="pClock">${fmtClock(P.remain)}</div>${s.note ? `<div class="hint center">${esc(s.note)}</div>` : ''}
        ${s.kind === 'hold' ? `<div class="sets">${Array.from({length:s.sets}, (_, j) => `<i class="${j+1 < s.set ? 'on' : j+1 === s.set ? 'now' : ''}">${j+1}</i>`).join('')}</div>` : ''}
        ${s.circuit ? `<div class="hint center">${s.sec}초 동안 쉬지 말고 반복</div>` : ''}`;
      main = `<button class="p-main ${P.paused ? '' : 'ghost'}" id="pPause">${P.paused ? '계속하기' : '잠깐 멈춤'}</button>`;
      subs = s.kind === 'hold' ? `<button id="pHard">너무 힘들어요</button><button id="pStopHold">여기까지 했어요</button><button id="pSkip">건너뛰기</button>`
                               : `<button id="pPrev">이전</button><button id="pSkip">건너뛰기</button>`;
    }
  }
  $('playerBody').innerHTML = `
    <div class="p-top"><button class="p-x" id="pQuit" aria-label="그만하기">✕</button><div class="p-phase">${esc(s.phase || '')}</div><div class="p-left">${fmtMin(P.plan.steps.slice(P.i).reduce((a,x)=>a+(x.sec||repSec(EX_MAP[x.ex]||{unit:'reps'}, x.target||0)),0))} 남음</div></div>
    <div class="p-bar"><i style="width:${pct}%"></i></div>
    <div class="p-center ${isRest ? 'rest' : ''}">${center}</div>
    <div class="p-bottom">${main}<div class="p-subs">${subs}</div></div>`;
  const on = (id, f) => { const el = $(id); if (el) el.onclick = f; };
  on('pQuit', quitPlayer); on('pSkip', () => { if (s.kind === 'reps' || s.kind === 'hold') record(s, 0); next(); });
  on('pPause', togglePause); on('pAdd', () => addRest(15)); on('pPrev', prev);
  on('pHow', () => openEx(s.ex));
  on('pDone', () => { record(s, P.adjust ?? s.target); beep(990, 0.12); next(); });
  on('pHard', tooHard);
  on('pFew', () => { P.adjust = Math.max(0, s.target - 2); renderPlayer(); });
  on('pMinus', () => { P.adjust = Math.max(0, P.adjust - 1); renderPlayer(); });
  on('pPlus', () => { P.adjust = P.adjust + 1; renderPlayer(); });
  on('pCancelAdj', () => { P.adjust = null; renderPlayer(); });
  on('pStopHold', () => { const done = Math.max(0, Math.round(s.sec - P.remain)); record(s, done); next(); });
}
function updateClock(){ const el = $('pClock'); if (el) el.textContent = fmtClock(P.remain); }

// 끝: 기분 고르기 → 기록 저장 → 단계 조정
function finishPlayer(full){
  clearInterval(P.iv);
  const min = Math.max(1, Math.round((Date.now() - P.startAt) / 60000));
  P.summary = { min, full };
  const sets = Object.values(P.results).reduce((a, r) => a + r.sets.filter(x => x > 0).length, 0);
  $('playerBody').innerHTML = `<div class="fin">
    <div class="fin-big">${full ? '오늘 운동 끝!' : '수고했어요!'}</div>
    <div class="fin-stats"><div><b>${min}</b><span>분</span></div>${sets ? `<div><b>${sets}</b><span>세트</span></div>` : ''}<div><b>${streak() + (doneOn(today()) ? 0 : 1)}</b><span>일째</span></div></div>
    <div class="fin-q">오늘 어땠어요?</div>
    <div class="fin-feel"><button data-feel="hard"><span>😵</span>힘들었어요</button><button data-feel="ok"><span>🙂</span>딱 좋았어요</button><button data-feel="easy"><span>😎</span>쉬웠어요</button></div>
    <div class="hint center">고른 것에 따라 다음 운동 단계가 정해져요</div>
  </div>`;
  $('playerBody').querySelectorAll('[data-feel]').forEach(b => b.onclick = () => saveSession(b.dataset.feel));
}
function quickDone(plan){
  Object.assign(P, { plan:JSON.parse(JSON.stringify(plan)), results:{}, hard:{}, startAt:Date.now() - plan.totalSec*1000 });
  plan.steps.forEach(s => { if (s.kind === 'reps' || s.kind === 'hold') record(s, s.target); });
  P.active = true; document.body.classList.add('lock'); $('player').classList.add('open');
  finishPlayer(true);
}
function saveSession(feel){
  const plan = P.plan, full = P.summary.full;
  const changes = [];
  const items = Object.values(P.results);
  // 근력 단계 조정 (서킷은 조정하지 않음)
  if (!DAY_TYPES[plan.type].circuit && !DAY_TYPES[plan.type].military) items.forEach(r => {
    const L = state.ladder[r.track], t = TRACKS[r.track];
    const ex = EX_MAP[t.steps[L.step]];
    if (r.ex !== ex.id && !P.hard[r.track]) return;          // 다른 단계로 바꿔서 한 날은 그대로
    const hitAll = r.sets.length >= (plan.sets || 1) && r.sets.every(x => x >= r.target);
    if (P.hard[r.track] || (feel === 'hard' && !hitAll)) {
      if (L.reps - ex.inc >= ex.base) { L.reps -= ex.inc; changes.push(`${t.n}: ${ex.n} ${L.reps}${ex.unit === 'sec' ? '초' : '회'}로 낮춤`); }
      else if (L.step > 0 && P.hard[r.track]) { L.step--; const e2 = EX_MAP[t.steps[L.step]]; L.reps = Math.min(e2.top, e2.base + e2.inc*2); changes.push(`${t.n}: '${e2.n}'로 한 단계 내림`); }
    } else if (hitAll && feel !== 'hard') {
      const add = ex.inc * (feel === 'easy' ? 2 : 1);
      if (L.reps + add > ex.top && L.step < t.steps.length-1) { L.step++; const e2 = EX_MAP[t.steps[L.step]]; L.reps = e2.base; changes.push(`⬆ ${t.n} 단계 올라감: '${e2.n}' ${e2.base}${e2.unit === 'sec' ? '초' : '회'}`); }
      else { L.reps += add; changes.push(`${t.n}: 다음엔 ${L.reps}${ex.unit === 'sec' ? '초' : '회'}`); }
    }
  });
  // 러닝·줄넘기 단계
  if (plan.outStep && full && feel !== 'hard') {
    if (plan.outStep.kind === 'run' && state.run.step === plan.outStep.step && state.run.step < RUN_STEPS.length-1) { state.run.step++; changes.push(`⬆ 러닝 단계 올라감: ${RUN_STEPS[state.run.step].n}`); }
    if (plan.outStep.kind === 'stair' && state.stair.step === plan.outStep.step && state.stair.step < STAIR_STEPS.length-1) { state.stair.step++; changes.push(`⬆ 천국의 계단 단계 올라감: ${STAIR_STEPS[state.stair.step].n}`); }
    if (plan.outStep.kind === 'rope' && state.rope.step === plan.outStep.step && state.rope.step < ROPE_STEPS.length-1) { state.rope.step++; changes.push(`⬆ 줄넘기 단계 올라감: ${ROPE_STEPS[state.rope.step].n}`); }
  }
  const s = { id:uid(), date:today(), t:Date.now(), type:DAY_TYPES[plan.type].outdoor ? 'out' : plan.type, min:P.summary.min, feel,
    items:items.map(r => ({ track:r.track, ex:r.ex, ex2:r.ex2 || null, target:r.target, sets:r.sets })), full };
  if (plan.outStep) s.out = plan.outStep;
  state.sessions.push(s); state.completedDays[s.date] = true;
  ui.swap = {};
  save({ settings:true });
  $('playerBody').innerHTML = `<div class="fin">
    <div class="fin-big">기록했어요 ✓</div>
    ${changes.length ? `<div class="fin-q">다음 운동은 이렇게 바뀌어요</div><ul class="changes">${changes.map(c => `<li class="${c.startsWith('⬆') ? 'up' : ''}">${esc(c)}</li>`).join('')}</ul>` : `<div class="hint center">다음에도 같은 단계로 해요</div>`}
    <button class="p-main" id="pClose">닫기</button></div>`;
  $('pClose').onclick = closePlayer;
}

// ===== 화면: 기록 =====
function renderRecord(){
  const t = today(), mStart = t.slice(0,8) + '01';
  const monthS = state.sessions.filter(s => s.date >= mStart);
  const monthDays = Object.keys(state.completedDays).filter(k => k >= mStart && state.completedDays[k]).length;
  const cw = currentWeight(), p = state.profile;
  $('recTiles').innerHTML = `
    <div class="tile"><span>이번 달 운동</span><b>${monthDays}<small>일</small></b></div>
    <div class="tile"><span>이번 달 시간</span><b>${(() => { const m = monthS.reduce((a,s)=>a+(s.min||0),0); return m < 120 ? `${m}<small>분</small>` : `${round1(m/60)}<small>시간</small>`; })()}</b></div>
    <div class="tile"><span>지금 체중</span><b>${cw}<small>kg</small></b></div>
    <div class="tile lime"><span>목표까지</span><b>${Math.max(0, round1(cw - p.goal))}<small>kg</small></b></div>`;
  drawChart();
  // 체중 목록
  const ws = weights().slice(-8).reverse();
  $('weightList').innerHTML = ws.length ? ws.map(w => `<div class="row"><span>${fmtDate(w.date)}</span><b>${w.weight}kg</b><button class="del" data-wd="${w.date}" aria-label="${fmtDate(w.date)} 체중 지우기">✕</button></div>`).join('') : '<div class="empty">아직 체중 기록이 없어요. 오늘 화면에서 적어 보세요.</div>';
  $('weightList').querySelectorAll('[data-wd]').forEach(b => b.onclick = () => deleteWeight(b.dataset.wd));
  renderCalendar();
  // 최근 운동
  const ss = [...state.sessions].sort((a,b) => (b.t||0) - (a.t||0)).slice(0, 15);
  $('sessionList').innerHTML = ss.length ? ss.map(s => {
    const det = (s.items||[]).map(it => { const e = EX_MAP[it.ex]; if (!e) return ''; const e2 = it.ex2 && EX_MAP[it.ex2]; return `${e.n}${e2 ? `→${e2.n}` : ''} ${it.sets.join('·')}${e.unit === 'sec' ? '초' : '회'}`; }).filter(Boolean).join(', ');
    const out = s.out?.kind === 'run' ? RUN_STEPS[s.out.step]?.n : s.out?.kind === 'rope' ? ROPE_STEPS[s.out.step]?.n : s.out?.kind === 'stair' ? STAIR_STEPS[s.out.step]?.n : '';
    return `<div class="sess"><div class="sess-top"><span class="pill t-${s.type}">${esc(sessionLabel(s))}</span><b>${fmtDate(s.date)}</b><span class="muted">${s.min}분 ${({hard:'😵',ok:'🙂',easy:'😎'})[s.feel] || ''}</span><button class="del" data-sd="${s.id}" aria-label="기록 지우기">✕</button></div>${det || out ? `<div class="sess-det">${esc(det || out)}</div>` : ''}</div>`;
  }).join('') : '<div class="empty">아직 운동 기록이 없어요. 첫 운동을 시작해 보세요!</div>';
  $('sessionList').querySelectorAll('[data-sd]').forEach(b => b.onclick = () => {
    if (!confirm('이 운동 기록을 지울까요?')) return;
    const s = state.sessions.find(x => x.id === b.dataset.sd);
    state.sessions = state.sessions.filter(x => x.id !== b.dataset.sd); state.deleted['s:'+b.dataset.sd] = Date.now();
    if (s && !state.sessions.some(x => x.date === s.date)) { delete state.completedDays[s.date]; state.deleted['d:'+s.date] = Date.now(); }
    save(); renderAll();
  });
}
function drawChart(){
  const cv = $('chart'), all = weights();
  const W = cv.clientWidth || 340, H = 200, dpr = window.devicePixelRatio || 1;
  cv.width = W*dpr; cv.height = H*dpr; cv.style.height = H + 'px';
  const c = cv.getContext('2d'); c.scale(dpr, dpr); c.clearRect(0,0,W,H);
  const css = getComputedStyle(document.documentElement), col = k => css.getPropertyValue(k).trim();
  if (all.length < 2) { c.fillStyle = col('--mute'); c.font = '15px Pretendard, sans-serif'; c.textAlign = 'center'; c.fillText(all.length ? '두 번 이상 적으면 그래프가 나와요' : '체중을 적으면 그래프가 나와요', W/2, H/2); $('chartNote').textContent = ''; return; }
  const p = state.profile, data = all.slice(-60);
  const vals = data.map(d => d.weight);
  let lo = Math.floor(Math.min(...vals) - 1), hi = Math.ceil(Math.max(...vals) + 1);
  if (hi - lo < 4) { const mid = (hi + lo) / 2; lo = Math.floor(mid - 2); hi = Math.ceil(mid + 2); }
  const goalIn = p.goal >= lo && p.goal <= hi;
  const t0 = parseDate(data[0].date).getTime(), t1 = Math.max(t0 + 864e5, parseDate(data[data.length-1].date).getTime());
  const L = 36, R = 10, T = 12, B = 24;
  const x = d => L + (parseDate(d).getTime() - t0) / (t1 - t0) * (W - L - R);
  const y = v => T + (hi - v) / (hi - lo) * (H - T - B);
  c.font = '12px Pretendard, sans-serif'; c.fillStyle = col('--mute'); c.strokeStyle = col('--line'); c.lineWidth = 1;
  for (let i=0;i<=4;i++){ const v = lo + (hi-lo)*i/4; c.beginPath(); c.moveTo(L, y(v)); c.lineTo(W-R, y(v)); c.stroke(); c.textAlign = 'right'; c.fillText(Math.round(v), L-6, y(v)+4); }
  // 목표선
  if (goalIn) {
    c.setLineDash([5,5]); c.strokeStyle = col('--orange'); c.beginPath(); c.moveTo(L, y(p.goal)); c.lineTo(W-R, y(p.goal)); c.stroke(); c.setLineDash([]);
    c.fillStyle = col('--orange'); c.textAlign = 'left'; c.fillText(`목표 ${p.goal}`, L+4, y(p.goal)-5);
  } else { c.fillStyle = col('--orange'); c.textAlign = 'right'; c.fillText(`목표 ${p.goal}kg ↓`, W-R, H-B-6); }
  // 7일 평균선
  const avgPts = data.map(d => { const from = addDays(d.date, -6); const win = all.filter(w => w.date >= from && w.date <= d.date); return [d.date, win.reduce((a,w)=>a+w.weight,0)/win.length]; });
  c.strokeStyle = col('--lime'); c.lineWidth = 3; c.lineJoin = 'round'; c.beginPath();
  avgPts.forEach(([d, v], i) => i ? c.lineTo(x(d), y(v)) : c.moveTo(x(d), y(v))); c.stroke();
  c.fillStyle = col('--ink');
  data.forEach(d => { c.beginPath(); c.arc(x(d.date), y(d.weight), 3, 0, Math.PI*2); c.fill(); });
  c.fillStyle = col('--mute'); c.textAlign = 'left'; c.fillText(fmtDate(data[0].date), L, H-6); c.textAlign = 'right'; c.fillText(fmtDate(data[data.length-1].date), W-R, H-6);
  // 예상
  const recent = all.filter(w => w.date >= addDays(today(), -28));
  let note = '';
  if (recent.length >= 3) {
    const days = (parseDate(recent[recent.length-1].date) - parseDate(recent[0].date)) / 864e5;
    const rate = days ? (recent[0].weight - recent[recent.length-1].weight) / days * 7 : 0;
    if (rate > 0.05) { const wk = Math.ceil((currentWeight() - p.goal) / rate); note = `최근 4주 일주일에 ${round1(rate)}kg씩 빠지는 중 · 이대로면 약 ${wk}주 뒤 목표`; }
    else note = '최근 4주는 체중이 그대로예요. 걷기·러닝을 조금 늘려 볼까요?';
  }
  $('chartNote').textContent = note;
}
function renderCalendar(){
  const t = today(); if (!ui.cal) ui.cal = t.slice(0,7);
  const [Y, M] = ui.cal.split('-').map(Number);
  const first = new Date(Y, M-1, 1), last = new Date(Y, M, 0).getDate();
  const lead = (first.getDay() + 6) % 7;
  const typeByDate = {}; state.sessions.forEach(s => { typeByDate[s.date] = typeByDate[s.date] || s.type; });
  let h = `<div class="cal-head"><button id="calPrev" aria-label="이전 달">‹</button><b>${Y}년 ${M}월</b><button id="calNext" aria-label="다음 달">›</button></div><div class="cal">` +
    ['월','화','수','목','금','토','일'].map(d => `<span class="cal-dow">${d}</span>`).join('') + '<span></span>'.repeat(lead);
  for (let d=1; d<=last; d++){
    const k = `${Y}-${pad2(M)}-${pad2(d)}`, done = doneOn(k);
    h += `<span class="cal-d ${done ? 'done' : ''} ${k === t ? 'today' : ''}" title="${done ? sessionLabel({type:typeByDate[k]||'old'}) : ''}">${d}</span>`;
  }
  $('calendar').innerHTML = h + '</div>';
  $('calPrev').onclick = () => { const d = new Date(Y, M-2, 1); ui.cal = `${d.getFullYear()}-${pad2(d.getMonth()+1)}`; renderCalendar(); };
  $('calNext').onclick = () => { const d = new Date(Y, M, 1); ui.cal = `${d.getFullYear()}-${pad2(d.getMonth()+1)}`; renderCalendar(); };
}

// ===== 화면: 단계표 =====
function renderLadder(){
  const groups = [
    ['상체', ['push','shoulder','dip','row','back']],
    ['하체', ['squat','lunge','hinge']],
    ['코어', ['core','abs']],
  ];
  const gearKeys = TRACK_KEYS.filter(k => TRACKS[k].gear && state.prefs[TRACKS[k].gear]);
  if (gearKeys.length) groups.push(['도구', gearKeys]);
  let h = '';
  groups.forEach(([g, keys]) => {
    h += `<div class="lg-title">${g}</div>`;
    keys.forEach(k => {
      const t = TRACKS[k], L = state.ladder[k], cur = EX_MAP[t.steps[L.step]];
      const swapNote = t.gear ? GEAR[t.gear].swaps.map(([ty, from]) => `${DAY_TYPES[ty].short} 날 ${TRACKS[from].n} 대신`).join(', ') : '';
      h += `<div class="lcard"><div class="lc-head"><b>${t.n}</b><span>${t.part}${swapNote ? ` · ${swapNote}` : ''}</span><em>${L.step+1}/${t.steps.length}단계</em></div>
        <ol class="lsteps">${t.steps.map((id, i) => { const e = EX_MAP[id]; const st = i < L.step ? 'past' : i === L.step ? 'cur' : 'next';
          return `<li class="${st}" data-ex="${id}"><i>${i < L.step ? '✓' : i+1}</i><span>${esc(e.n)}</span>${i === L.step ? `<small>지금 ${L.reps}${e.unit === 'sec' ? '초' : '회'} → ${e.top}${e.unit === 'sec' ? '초' : '회'} 되면 다음 단계</small>` : ''}</li>`; }).join('')}</ol></div>`;
    });
  });
  h += `<div class="lg-title">유산소</div>`;
  const outs = [['러닝', RUN_STEPS, state.run.step, 'run', '밖에서'], ['줄넘기', ROPE_STEPS, state.rope.step, 'rope', '밖에서 (집 안은 소음)']];
  if (state.prefs.stair) outs.push(['천국의 계단', STAIR_STEPS, state.stair.step, 'stair', '집에서 · 비 오는 날에도']);
  outs.forEach(([n, arr, cur, key, where]) => {
    h += `<div class="lcard"><div class="lc-head"><b>${n}</b><span>${where}</span><em>${cur+1}/${arr.length}단계</em></div>
      <ol class="lsteps">${arr.map((r, i) => `<li class="${i < cur ? 'past' : i === cur ? 'cur' : 'next'}" data-out="${key}:${i}"><i>${i < cur ? '✓' : i+1}</i><span>${r.n}</span>${i === cur ? '<small>끝까지 하고 "힘들었어요"가 아니면 다음 단계</small>' : ''}</li>`).join('')}</ol></div>`;
  });
  $('ladderList').innerHTML = h;
  $('ladderList').querySelectorAll('[data-ex]').forEach(li => li.onclick = () => openEx(li.dataset.ex, { setStep:true }));
  $('ladderList').querySelectorAll('[data-out]').forEach(li => li.onclick = () => {
    const [k, i] = li.dataset.out.split(':'); const arr = ({ run:RUN_STEPS, rope:ROPE_STEPS, stair:STAIR_STEPS })[k];
    if (state[k].step === +i) return;
    if (confirm(`'${arr[i].n}'부터 할까요?`)) { state[k].step = +i; save({settings:true}); renderAll(); }
  });
}

// ===== 화면: 내 정보 =====
function renderSync(){
  const el = $('syncDot'); if (!el) return;
  const map = { local:['이 기기에만 저장', 'off'], syncing:['저장하는 중…', 'busy'], ok:['저장됨', 'ok'], error:['저장 실패 · 이 기기에는 저장됨', 'err'] };
  const [txt, cls] = FB.user ? map[FB.status] || map.ok : map.local;
  el.className = 'sync ' + cls; el.textContent = txt;
}
function renderMe(){
  const p = state.profile;
  $('account').innerHTML = FB.user
    ? `<div class="acc"><div class="acc-av">${esc((FB.user.displayName || FB.user.email || '?').slice(0,1))}</div><div><b>${esc(FB.user.displayName || '로그인됨')}</b><span>${esc(FB.user.email || '')}</span></div></div>
       <div class="hint">어느 기기에서 로그인해도 같은 기록이 보여요. 인터넷이 끊겨도 이 기기에 먼저 저장되고, 연결되면 합쳐져요.</div>
       <button class="btn-line full" id="btnLogout">로그아웃</button>`
    : `<div class="hint">지금은 이 기기(브라우저)에만 저장돼요. 구글로 로그인하면 폰·PC 어디서나 같은 기록을 볼 수 있고, 다른 사람은 못 봐요.</div>
       <button class="btn-google full" id="btnLogin"><span>G</span>구글 계정으로 로그인</button>`;
  if ($('btnLogin')) $('btnLogin').onclick = login;
  if ($('btnLogout')) $('btnLogout').onclick = logout;
  renderSync();
  $('setHeight').value = p.height; $('setStart').value = p.start; $('setGoal').value = p.goal;
  $('weekPlan').innerHTML = [1,2,3,4,5,6,0].map(d => `<label class="wp-row"><span>${DAYS[d]}</span><select data-wd="${d}">${Object.entries(DAY_TYPES).map(([k,T]) => `<option value="${k}" ${state.week[d] === k ? 'selected' : ''}>${T.n}</option>`).join('')}</select></label>`).join('');
  $('weekPlan').querySelectorAll('select').forEach(s => s.onchange = () => { state.week[+s.dataset.wd] = s.value; save({settings:true}); renderToday(); toast(`${DAYS[+s.dataset.wd]}요일: ${DAY_TYPES[s.value].n}`); });
  $('prefMin').innerHTML = [30,45,60].map(m => `<button class="chip ${state.prefs.minutes === m ? 'on' : ''}" data-pm="${m}">${m}분</button>`).join('');
  $('prefMin').querySelectorAll('[data-pm]').forEach(b => b.onclick = () => { state.prefs.minutes = +b.dataset.pm; ui.minutes = null; save({settings:true}); renderAll(); });
  $('prefRoller').checked = !!state.prefs.roller;
  $('prefStair').checked = !!state.prefs.stair;
  ['gymball','medball','stepbox'].forEach(g => { $('pref_' + g).checked = !!state.prefs[g]; });
}
function initMe(){
  $('btnSaveProfile').onclick = () => {
    const h = parseFloat($('setHeight').value), s = parseFloat($('setStart').value), g = parseFloat($('setGoal').value);
    if ([h,s,g].some(isNaN) || g >= s) { toast('숫자를 확인해 주세요 (목표는 시작 체중보다 작게)'); return; }
    state.profile = { height:h, start:s, goal:g }; save({settings:true}); renderAll(); toast('저장했어요');
  };
  $('prefRoller').onchange = () => { state.prefs.roller = $('prefRoller').checked; save({settings:true}); renderToday(); };
  $('prefStair').onchange = () => { state.prefs.stair = $('prefStair').checked; save({settings:true}); renderAll(); };
  ['gymball','medball','stepbox'].forEach(g => { $('pref_' + g).onchange = () => { state.prefs[g] = $('pref_' + g).checked; ui.swap = {}; save({settings:true}); renderAll(); toast(`${GEAR[g].n} ${state.prefs[g] ? '동작을 넣었어요' : '동작을 뺐어요'}`); }; });
  $('btnBackup').onclick = () => download(`홈트기록_${today()}.json`, JSON.stringify(state, null, 1), 'application/json');
  $('btnCsv').onclick = () => {
    const rows = [['날짜','종류','시간(분)','느낌','내용']];
    [...state.sessions].sort((a,b)=>(a.t||0)-(b.t||0)).forEach(s => rows.push([s.date, sessionLabel(s), s.min, ({hard:'힘듦',ok:'적당',easy:'쉬움'})[s.feel]||'', (s.items||[]).map(it => `${EX_MAP[it.ex2||it.ex]?.n||''} ${it.sets.join('/')}`).join(' | ')]));
    rows.push([]); rows.push(['날짜','체중(kg)']); weights().forEach(w => rows.push([w.date, w.weight]));
    download(`홈트기록_${today()}.csv`, '\ufeff' + rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g,'""')}"`).join(',')).join('\n'), 'text/csv');
  };
  $('fileRestore').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      const incoming = data.v === 7 ? data : fromOld(data);
      state = mergeStates(state, incoming); save({settings:true}); renderAll(); toast('백업 파일의 기록을 합쳤어요');
    } catch(err){ toast('이 파일은 읽을 수 없어요'); }
    e.target.value = '';
  };
}
function download(name, text, type){
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

// ===== 탭·시작 =====
function showTab(tab){
  ui.tab = tab;
  document.querySelectorAll('.tab').forEach(s => s.classList.toggle('active', s.id === 'tab-' + tab));
  document.querySelectorAll('nav.bottom button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  renderAll(); window.scrollTo({ top:0 });
}
function renderAll(){
  renderToday();
  if (ui.tab === 'record') renderRecord();
  if (ui.tab === 'ladder') renderLadder();
  if (ui.tab === 'me') renderMe();
  renderSync();
}
function init(){
  state = loadLocal();
  document.querySelectorAll('nav.bottom button').forEach(b => b.onclick = () => showTab(b.dataset.tab));
  $('sheet').onclick = e => { if (e.target.id === 'sheet') closeSheet(); };
  $('sheetClose').onclick = closeSheet;
  initMe();
  const qs = new URLSearchParams(location.search).get('tab');
  showTab(['today','record','ladder','me'].includes(qs) ? qs : 'today');
  window.addEventListener('resize', () => { if (ui.tab === 'record') drawChart(); });
}
document.addEventListener('DOMContentLoaded', init);
