const famousSayings = [
    "인생에서 많은 패배에 직면하겠지만 결코 패배하지 말라.", "인생에서 가장 큰 영광은 넘어지지 않는 것에 있는 것이 아니라 매번 일어선다는 데 있다.", "결국, 여러분의 인생에서 중요한 것은 지나가는 세월이 아닌 생활이다.", "생활은 과감한 모험이거나 아니면 아무것도 아니다.", "많은 인생의 실패는 사람이 포기할 때 자신이 성공에 얼마나 가까이 있는지 깨닫지 못하는 것이다.", "인생의 위대한 모험이거나 아니면 아무것도 아니다.", "어떤 일에 너무 많은 시간을 걸리면, 당신은 그것을 완성하지 못할 것이다.", "별을 바라보고 땅을 밟는다.", "일기예보에도 불구하고, 봄처럼 살아라",
    
];

const famousTxt = document.getElementById('famousTxt');

function randFamous() {
    let index = Math.floor(Math.random() * famousSayings.length);
    console.log(index);
    famousTxt.textContent = famousSayings[index];
    console.log(famousSayings[index]);
};

const randBtn = document.getElementById('randBtn');
randBtn.addEventListener('click',randFamous);