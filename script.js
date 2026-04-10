const questions = [
    {
        id: 1,
        category: "职业",
        text: "工作/学习上遇到难题，你会？",
        options: [
            { value: "A", text: "直接问人，最快解决" },
            { value: "B", text: "先自己琢磨，不行再问" },
            { value: "C", text: "死磕到底，必须自己搞定" }
        ]
    },
    {
        id: 2,
        category: "社交",
        text: "朋友约你去一个很多陌生人的局，你会？",
        options: [
            { value: "A", text: "不去，怕尴尬" },
            { value: "B", text: "去，但先观察一下" },
            { value: "C", text: "去，当场就能打成一片" }
        ]
    },
    {
        id: 3,
        category: "情感",
        text: "心情不好时，你更倾向于？",
        options: [
            { value: "A", text: "自己消化，不想影响别人" },
            { value: "B", text: "找好朋友吐槽一下" },
            { value: "C", text: "必须说出来，不然憋得慌" }
        ]
    },
    {
        id: 4,
        category: "交友",
        text: "认识新朋友时，你更看重？",
        options: [
            { value: "A", text: "三观一致，聊得来最重要" },
            { value: "B", text: "能玩到一起，开心就好" },
            { value: "C", text: "实力强，能带我进步" }
        ]
    },
    {
        id: 5,
        category: "生活",
        text: "周末终于有空了，你会？",
        options: [
            { value: "A", text: "宅家追剧，谁也别烦我" },
            { value: "B", text: "约个小局，2-3个好友" },
            { value: "C", text: "组大派对，人多热闹" }
        ]
    },
    {
        id: 6,
        category: "吃饭",
        text: "点餐时你更倾向于？",
        options: [
            { value: "A", text: "永远点那几道爱吃的" },
            { value: "B", text: "偶尔试试新的" },
            { value: "C", text: "有新品必须第一个尝" }
        ]
    },
    {
        id: 7,
        category: "运动",
        text: "朋友邀你一起运动，你选？",
        options: [
            { value: "A", text: "我选择在家躺着" },
            { value: "B", text: "散步/瑜伽这种温和的" },
            { value: "C", text: "跳舞/打球这种暴汗的" }
        ]
    },
    {
        id: 8,
        category: "社交",
        text: "群里在聊你不熟悉的话题，你会？",
        options: [
            { value: "A", text: "默默潜水不说话" },
            { value: "B", text: "先了解一下再参与" },
            { value: "C", text: "直接插话，边聊边学" }
        ]
    },
    {
        id: 9,
        category: "生活",
        text: "做计划时，你更偏向？",
        options: [
            { value: "A", text: "详细计划，每一步都安排好" },
            { value: "B", text: "大概有个方向就行" },
            { value: "C", text: "计划赶不上变化，走一步看一步" }
        ]
    },
    {
        id: 10,
        category: "情感",
        text: "朋友向你吐槽，你会？",
        options: [
            { value: "A", text: "帮她分析问题，给建议" },
            { value: "B", text: "听着就好，陪着她" },
            { value: "C", text: "一起骂，怎么解气怎么来" }
        ]
    }
];

const results = {
    "AAAAA": {
        drink: "白开水",
        emoji: "💧",
        subtitle: "清澈见底的治愈系",
        quote: "你是那种让人觉得「有你在就很安心」的存在。你不喜欢抢风头，但你的存在本身就是一种力量。大家总说你「淡然」，其实你只是不想在不值得的事情上浪费精力。",
        dimensions: { social: 25, action: 40, emotion: 85, intimacy: 70, curious: 30, tolerance: 90 },
        partyBehavior: "酒局上你总是那个安静吃饭的人，别人拼酒你吃菜，别人聊天你微笑。不争不抢，但每个人都觉得有你在很安心。你会默默照顾喝多的人，帮大家收拾残局，但从不张扬。",
        personality: "像白开水一样，看似平淡但最不可或缺。你温和、稳定、不喜欢折腾，但内心有自己的坚持。没有攻击性，但也有自己的小原则。你觉得人际关系不需要那么复杂，舒服最重要。你不喜欢给别人添麻烦，也不喜欢别人太麻烦你。但朋友真的需要你时，你永远都在。",
        advice: "适当让自己「被需要」也是一种温度。可以试着接受别人的好意，不是什么都要自己扛。偶尔也让别人照顾你一下，这不会给人添麻烦的，反而会让对方觉得被信任。",
        bestMatch: "威士忌 —— 一个浓烈一个清淡，意外地搭。",
        moment: "代表瞬间：大家都在抢着说话时，你注意到有人杯子空了，默默帮她满上。"
    },
    "AAAAB": {
        drink: "小甜水",
        emoji: "🍹",
        subtitle: "人畜无害的软萌系",
        quote: "你是朋友圈里的「小可爱担当」。大家总忍不住想照顾你，不是因为你弱，而是因为你的单纯让人觉得很珍贵。你看起来没什么攻击性，但你的柔软本身就是一种武器。",
        dimensions: { social: 35, action: 35, emotion: 65, intimacy: 85, curious: 40, tolerance: 80 },
        partyBehavior: "酒局上你是被照顾的那个，大家会帮你挡酒，给你递饮料。你只要安安静静地可爱就好。你会认真听每个人说话，用亮晶晶的眼睛看着对方，让说话的人觉得自己特别重要。",
        personality: "像小甜水一样，甜度刚刚好，没有攻击性。你温和善良，喜欢简单的生活，偶尔会有点小纠结，但总能自愈。你对世界保持着善意，愿意相信美好的事物。你不喜欢复杂的人际关系，觉得大家简简单单相处就好。你会因为小事开心很久，这种感染力让身边的人也觉得快乐。",
        advice: "你的单纯很珍贵，但也要学会保护自己。不是所有人都值得你掏心掏肺。可以善良，但要有边界。偶尔让自己「不好惹」一点，反而会让真正在乎你的人更安心。",
        bestMatch: "朗姆酒 —— 甜酒配烈酒，绝配。",
        moment: "代表瞬间：大家讲了个有点冷的笑话，只有你认认真真地笑出了声，让讲笑话的人特别感动。"
    },
    "AAABB": {
        drink: "梅酒",
        emoji: "🫗",
        subtitle: "酸甜适度的文艺系",
        quote: "你是那种「越品越有味道」的人。初遇时觉得你有点距离感，熟悉后才发现你的有趣。你有自己的小世界，不是谁都能进得去，但进去的人都不想出来。",
        dimensions: { social: 40, action: 45, emotion: 70, intimacy: 60, curious: 55, tolerance: 75 },
        partyBehavior: "酒局上你不怎么说话，但会安静地听大家聊，偶尔点头微笑。有人注意到你的话会眼前一亮。你会在恰到好处的时候说一句很有见地的话，让大家对你刮目相看。",
        personality: "像梅酒一样，初尝有点酸，再品有甜味。你有自己的小世界，温柔但有距离感，熟悉后会发现你的有趣。你喜欢有品质的东西，不随波逐流，有自己的审美。你需要独处时间充电，但也享受和知己的深度交流。你看起来冷淡，其实心里比谁都在乎。",
        advice: "可以试着主动一点，你不说别人可能永远不知道你在想什么。偶尔把自己的「有趣」展示出来，会让更多人发现你的好。你值得被更多人看见。",
        bestMatch: "莫斯科骡子 —— 一个安静一个活泼，互补。",
        moment: "代表瞬间：大家都在闹哄哄时，你坐在角落看着书或者发着呆，有人过来跟你搭话，才发现你脑子里装着那么多有意思的想法。"
    },
    "AABBB": {
        drink: "莫吉托",
        emoji: "🍸",
        subtitle: "清爽宜人的治愈系",
        quote: "你是朋友圈里的「社交万金油」。跟谁都能聊两句，跟谁都不会太近。你知道什么场合说什么话，这种分寸感让大家都喜欢跟你相处。",
        dimensions: { social: 65, action: 55, emotion: 80, intimacy: 65, curious: 60, tolerance: 85 },
        partyBehavior: "酒局上你是那个恰到好处的存在，不吵不闹但能接住所有梗，跟你聊天很舒服。你会照顾到在场的每一个人，不让任何人被冷落。",
        personality: "像莫吉托一样，清爽、舒服、没有负担。你情商很高，总能照顾到别人的情绪，是朋友圈里的粘合剂。你不喜欢冲突，总能用巧妙的方式化解尴尬。你看起来对谁都很好，但其实心里有杆秤，谁是真心谁是假意你都清楚。",
        advice: "偶尔也可以任性一点，不用永远那么「懂事」。你不需要让所有人都满意，最重要的是让自己开心。试着把真实的情绪表现出来，真正喜欢你的人会接受你的全部。",
        bestMatch: "二锅头 —— 一个柔和一个刚烈，中和一下。",
        moment: "代表瞬间：有人说了句不合时宜的话，大家都很尴尬，你巧妙地转移了话题，让场面又活络了起来。"
    },
    "ABBBB": {
        drink: "莫斯科骡子",
        emoji: "🍺",
        subtitle: "气泡满满的活力系",
        quote: "你是朋友圈里的「小太阳」。有你在就不会冷场，你的活力能感染身边的每一个人。你好像永远都那么开心，大家都喜欢跟你待在一起。",
        dimensions: { social: 85, action: 75, emotion: 60, intimacy: 70, curious: 75, tolerance: 70 },
        partyBehavior: "酒局上你是活跃气氛的小能手，有你在就不会冷场。你会主动找话题，带大家玩游戏。你可以跟任何人都聊得很开心，让每个人都觉得自己是焦点。",
        personality: "像莫斯科骡子一样，气泡充足、口感清爽。你活泼、外向、充满能量，是朋友圈里的小太阳。你喜欢新鲜事物，乐于尝试，从不害怕失败。你看起来大大咧咧，其实也有细腻的一面，会注意到别人的小情绪。",
        advice: "你的活力很宝贵，但偶尔也要慢下来。不用永远那么「有精神」，累了就休息一下。试着享受安静，你会发现独处也有独处的乐趣。",
        bestMatch: "梅酒 —— 动与静的完美平衡。",
        moment: "代表瞬间：酒局有点冷场，你突然提议玩个游戏，瞬间把气氛炒热了，大家都玩得很开心。"
    },
    "BBBBB": {
        drink: "红酒",
        emoji: "🍷",
        subtitle: "优雅从容的平衡系",
        quote: "你是那种「什么都刚刚好」的人。不激进也不落后，不热情也不冷淡。你有自己的节奏，不被外界干扰。这种从容让很多人羡慕。",
        dimensions: { social: 60, action: 55, emotion: 75, intimacy: 55, curious: 60, tolerance: 75 },
        partyBehavior: "酒局上你是那个从容不迫的人，跟谁都能聊两句，但保持着优雅的距离。分寸感拿捏得刚刚好。你不会过度饮酒，也不会扫大家的兴，一切都恰到好处。",
        personality: "像红酒一样，需要慢慢品才能懂。你成熟、稳重、有品味，对生活有自己的要求和追求。你不喜欢太极端的东西，觉得平衡才是最好的状态。你看起来没什么棱角，但其实很清楚自己想要什么。",
        advice: "偶尔可以试试「失控」的感觉，生活不需要永远那么有计划。冲动一次也没关系，说不定会有意想不到的惊喜。你已经很稳了，可以偶尔疯一下。",
        bestMatch: "威士忌 —— 两个有故事的酒，惺惺相惜。",
        moment: "代表瞬间：大家都在抢着买单，你不紧不慢地站起来说了句话，既化解了争抢，又让大家都觉得舒服。"
    },
    "BBBBC": {
        drink: "朗姆酒",
        emoji: "🥃",
        subtitle: "自由奔放的海岛系",
        quote: "你是朋友圈里的「有趣担当」。跟你在一起永远不会无聊，你总有新奇的想法，总能发现生活中的乐趣。你的随性让人觉得放松。",
        dimensions: { social: 75, action: 70, emotion: 55, intimacy: 60, curious: 85, tolerance: 65 },
        partyBehavior: "酒局上你是那个能带动氛围的人，会讲段子会玩梗，有你在就有笑声。你可以跟任何人都玩到一起，这种能力让人佩服。",
        personality: "像朗姆酒一样，带点热带风情，自由又浪漫。你有趣、随性、不喜欢被约束，总能给朋友带来新鲜感。你热爱生活，总能在平凡的日子里找到乐趣。你不喜欢想太长远，觉得活在当下最重要。",
        advice: "自由很重要，但偶尔也要给生活一点「锚点」。不是说要被束缚，而是要有一些确定的东西。这样你的自由才不会变成漂泊。",
        bestMatch: "小甜水 —— 你负责闹，她负责笑。",
        moment: "代表瞬间：本来只是个普通的聚会，你突然提议去一个大家都没去过的地方，结果那天晚上大家都玩得特别开心，成了一段难忘的回忆。"
    },
    "BBBCC": {
        drink: "鸡尾酒",
        emoji: "🍸",
        subtitle: "多彩多变的百变系",
        quote: "你是那种「永远猜不透」的人。今天可以很安静，明天可以很疯癫。你有很多面，每一面都是真实的你。这种多变让你充满魅力。",
        dimensions: { social: 70, action: 65, emotion: 50, intimacy: 55, curious: 90, tolerance: 60 },
        partyBehavior: "酒局上你可以安静也可以疯，看心情也看场合。你会根据氛围调整自己的状态。你既能陪人安安静静地聊天，也能带动大家嗨起来，这种适配度让人惊叹。",
        personality: "像鸡尾酒一样，有很多种口味和可能。你多变、有趣、不喜欢一成不变，生活要多姿多彩才有意思。你对世界充满好奇心，什么都想试试。你看起来没什么定性，但其实你知道自己的核心是什么。",
        advice: "多变是你的优势，但也要找到一个「基本款」的自己。不用永远都在变，有些东西保持不变反而更有力量。你已经很丰富了，可以试着让自己更「专一」一点。",
        bestMatch: "红酒 —— 一个变一个稳，完美组合。",
        moment: "代表瞬间：前一秒你还在跟大家疯闹，后一秒有人提到一个沉重的话题，你瞬间切换到认真模式，给出了很有深度的见解。"
    },
    "BBCCC": {
        drink: "威士忌",
        emoji: "🥃",
        subtitle: "浓烈醇厚的力量系",
        quote: "你是朋友圈里的「主心骨」。遇到事大家第一个想到的就是你。你话不多，但说出来的话都有分量。这种靠谱让人安心。",
        dimensions: { social: 55, action: 85, emotion: 70, intimacy: 45, curious: 50, tolerance: 55 },
        partyBehavior: "酒局上你是那个镇得住场的人，不怒自威。不用怎么说话，大家都会不自觉地听你的。你会把控整个局面，不让事情失控，这种能力让人服气。",
        personality: "像威士忌一样，浓烈、醇厚、有故事。你独立、有主见、不依赖别人，是朋友眼中的主心骨。你不喜欢废话，觉得行动比语言重要。你看起来很难接近，但其实对自己人特别护短。",
        advice: "可以试着「示弱」，不是所有事情都要自己扛。让别人帮你不是输了，反而会让关系更亲近。你已经很强了，可以偶尔柔软一点。",
        bestMatch: "白开水 —— 烈过之后，需要一杯清水的温柔。",
        moment: "代表瞬间：大家都慌了神不知道怎么办时，你冷静地站出来，有条不紊地安排大家做这做那，很快就解决了问题。"
    },
    "BCCCC": {
        drink: "龙舌兰",
        emoji: "🫗",
        subtitle: "直接爽快的飒爽系",
        quote: "你是那种「跟你相处特别舒服」的人。不扭捏、不做作、有话直说。跟你在一起不用猜来猜去，这种真实很珍贵。",
        dimensions: { social: 70, action: 80, emotion: 45, intimacy: 50, curious: 75, tolerance: 50 },
        partyBehavior: "酒局上你是那个说喝就喝的人，不墨迹不扭捏。你会直接表达自己的想法，开心最重要。你敢爱敢恨，喜欢就一起玩，不喜欢就拉倒，这种爽快让人佩服。",
        personality: "像龙舌兰一样，直接、爽快、够劲。你真实、不做作，爱憎分明，跟你相处特别舒服。你不喜欢玩心眼，觉得简单点最好。你看起来有点冲，但其实只是不想绕弯子，你的心是最真诚的。",
        advice: "直接是好事，但偶尔也可以「委婉」一点。不是所有人都能接受你的直接方式。表达方式可以调整，只要真心不变就好。",
        bestMatch: "莫吉托 —— 一个烈一个柔，刚刚好。",
        moment: "代表瞬间：有人拐弯抹角说了半天，你直接点破了问题的核心，虽然有点直接，但大家都觉得「对啊，就是这样」。"
    },
    "CCCCC": {
        drink: "二锅头",
        emoji: "🍶",
        subtitle: "千杯不倒的硬核系",
        quote: "你是朋友圈里的「最强大腿」。讲义气、靠得住、有事真上。你不玩虚的，能处就是能处，不能处也不勉强。这种真性情让人敬佩。",
        dimensions: { social: 65, action: 95, emotion: 40, intimacy: 60, curious: 70, tolerance: 45 },
        partyBehavior: "酒局上你是那个千杯不倒的传说，有人来挑战你都能接招。你直来直往，喝开心最重要。你会为朋友挡酒，会替兄弟出头，这种义气让人服气。",
        personality: "像二锅头一样，够烈、够劲、够真实。你豪爽、讲义气、不绕弯子，是朋友眼中最靠谱的存在。你爱憎分明，对自己人特别好，对敌人也不手软。你看起来大大咧咧，其实心里比谁都明白。",
        advice: "刚是好事，但刚过易折。偶尔也可以「柔」一点，不是什么都要用硬碰硬的方式解决。你的棱角很珍贵，但也可以有一点点弧度。",
        bestMatch: "莫吉托 —— 一个刚一个柔，完美中和。",
        moment: "代表瞬间：有人欺负你朋友，你二话不说就站出来了，虽然最后可能也没怎么样，但那份气势就让对方怂了。"
    }
};

let currentQuestion = 0;
let answers = [];

function startTest() {
    currentQuestion = 0;
    answers = [];
    document.getElementById('intro-page').classList.remove('active');
    document.getElementById('test-page').classList.add('active');
    showQuestion();
}

function showQuestion() {
    const question = questions[currentQuestion];
    document.getElementById('q-number').textContent = `第 ${currentQuestion + 1} 题 / 10`;
    document.getElementById('question').textContent = question.text;
    document.getElementById('progress').style.width = `${(currentQuestion / 10) * 100}%`;

    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';

    question.options.forEach(option => {
        const div = document.createElement('div');
        div.className = 'option';
        div.textContent = option.text;
        div.onclick = () => selectOption(option.value);
        optionsContainer.appendChild(div);
    });
}

function selectOption(value) {
    answers.push(value);
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById('progress').style.width = '100%';
    document.getElementById('test-page').classList.remove('active');
    document.getElementById('result-page').classList.add('active');

    let resultKey = getResultKey();
    let result = results[resultKey];

    document.getElementById('result-drink').textContent = result.emoji;
    document.getElementById('result-title').textContent = result.drink;
    document.getElementById('result-subtitle').textContent = result.subtitle;
    document.getElementById('result-quote').textContent = result.quote;
    document.getElementById('party-behavior').textContent = result.partyBehavior;
    document.getElementById('personality').textContent = result.personality;
    document.getElementById('advice').textContent = result.advice;
    document.getElementById('best-match').textContent = result.bestMatch;
    document.getElementById('result-moment').textContent = result.moment;

    document.getElementById('dim-social').textContent = result.dimensions.social + '%';
    document.getElementById('dim-action').textContent = result.dimensions.action + '%';
    document.getElementById('dim-emotion').textContent = result.dimensions.emotion + '%';
    document.getElementById('dim-intimacy').textContent = result.dimensions.intimacy + '%';
    document.getElementById('dim-curious').textContent = result.dimensions.curious + '%';
    document.getElementById('dim-tolerance').textContent = result.dimensions.tolerance + '%';

    setTimeout(() => {
        document.getElementById('bar-social').style.width = result.dimensions.social + '%';
        document.getElementById('bar-action').style.width = result.dimensions.action + '%';
        document.getElementById('bar-emotion').style.width = result.dimensions.emotion + '%';
        document.getElementById('bar-intimacy').style.width = result.dimensions.intimacy + '%';
        document.getElementById('bar-curious').style.width = result.dimensions.curious + '%';
        document.getElementById('bar-tolerance').style.width = result.dimensions.tolerance + '%';
    }, 100);
}

function getResultKey() {
    let countA = answers.filter(a => a === 'A').length;
    let countB = answers.filter(a => a === 'B').length;
    let countC = answers.filter(a => a === 'C').length;

    if (countA >= 4) return "AAAAA";
    if (countA >= 3 && countB >= 2) return "AAAAB";
    if (countA >= 2 && countB >= 3) return "AAABB";
    if (countA >= 1 && countB >= 4) return "AABBB";
    if (countA >= 1 && countB >= 3) return "ABBBB";
    if (countB >= 5) return "BBBBB";
    if (countB >= 4 && countC >= 1) return "BBBBC";
    if (countB >= 3 && countC >= 2) return "BBBCC";
    if (countB >= 2 && countC >= 3) return "BBCCC";
    if (countB >= 1 && countC >= 4) return "BCCCC";
    if (countC >= 5) return "CCCCC";

    return "BBBBB";
}

function restartTest() {
    document.getElementById('result-page').classList.remove('active');
    document.getElementById('intro-page').classList.add('active');

    document.getElementById('bar-social').style.width = '0%';
    document.getElementById('bar-action').style.width = '0%';
    document.getElementById('bar-emotion').style.width = '0%';
    document.getElementById('bar-intimacy').style.width = '0%';
    document.getElementById('bar-curious').style.width = '0%';
    document.getElementById('bar-tolerance').style.width = '0%';
}
