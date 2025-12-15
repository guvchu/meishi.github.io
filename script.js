// 从本地存储加载食谱数据，如果不存在则使用默认数据
let recipes = JSON.parse(localStorage.getItem('recipes')) || [
    {
        id: 1,
        name: "经典番茄炒蛋",
        description: "家常菜中的经典之作，简单易做，营养丰富",
        image: "https://pic.rmb.bdstatic.com/bjh/240916/dump/3388441280b82fdb67e23700b0d3d21f.jpeg", // 使用更可靠的占位图片
        ingredients: ["鸡蛋 4个", "番茄 2个", "盐 适量", "油 适量"],
        instructions: ["鸡蛋打散备用", "番茄切块", "热锅加油，炒鸡蛋至凝固盛起", "炒番茄出汁", "加入鸡蛋翻炒", "调味后即可"],
        prepTime: 15,
        difficulty: "简单"
    },
    {
        id: 2,
        name: "香煎牛排",
        description: "餐厅级别的牛排，在家也能轻松制作",
        image: "https://qcloud.dpfile.com/pc/Yifk5du56Kc4r-_RIfEJR9j7vRSp7YKuqwXITTkfP8qAsIFLGWozdCAXlou6LbuO.jpg", // 使用更可靠的占位图片
        ingredients: ["牛排 1块", "黑胡椒 适量", "盐 适量", "橄榄油 适量", "黄油 20g"],
        instructions: ["牛排解冻并擦干水分", "撒上盐和黑胡椒腌制", "热锅加橄榄油", "放入牛排煎至两面金黄", "加入黄油增香", "根据喜好控制熟度"],
        prepTime: 25,
        difficulty: "中等"
    },
    {
        id: 3,
        name: "巧克力蛋糕",
        description: "口感绵密的巧克力蛋糕，甜品爱好者必尝",
        image: "https://qcloud.dpfile.com/pc/olp30IrX8oDQieRvY4IYavKqkLXlF5ihBl4FHl9vth7bG9ciVZuxF6IX_GtgPLDo.jpg", // 使用更可靠的占位图片
        ingredients: ["低筋面粉 100g", "可可粉 30g", "鸡蛋 3个", "糖 100g", "黄油 100g", "泡打粉 5g"],
        instructions: ["黄油融化放凉", "鸡蛋加糖打发", "筛入面粉和可可粉", "加入融化的黄油搅拌", "倒入模具", "180°C烘烤30分钟"],
        prepTime: 45,
        difficulty: "中等"
    }
];

document.addEventListener('DOMContentLoaded', function() {
    displayRecipes();
    setupEventListeners();
});

// 显示食谱
function displayRecipes() {
    const recipeGrid = document.getElementById('recipeGrid');
    recipeGrid.innerHTML = '';

    recipes.forEach(recipe => {
        const recipeCard = document.createElement('div');
        recipeCard.className = 'recipe-card';
        recipeCard.onclick = () => showRecipeDetails(recipe);

        recipeCard.innerHTML = `
            <div class="recipe-image">
                <img src="${recipe.image || 'https://placehold.co/300x200?text=食谱图片'}" alt="${recipe.name}" onerror="this.onerror=null;this.src='https://placehold.co/300x200?text=图片加载失败';">
            </div>
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.name}</h3>
                <p class="recipe-description">${recipe.description}</p>
                <div class="recipe-meta">
                    <span>${recipe.prepTime}分钟</span>
                    <span class="difficulty-${getDifficultyClass(recipe.difficulty)}">${recipe.difficulty}</span>
                </div>
            </div>
        `;

        recipeGrid.appendChild(recipeCard);
    });
}

// 获取难度类别（用于CSS类名）
function getDifficultyClass(difficulty) {
    switch(difficulty) {
        case '简单': return 'easy';
        case '中等': return 'medium';
        case '困难': return 'hard';
        default: return 'easy';
    }
}

// 显示食谱详情
function showRecipeDetails(recipe) {
    // 创建模态窗口显示食谱详情
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.position = 'fixed';
    modal.style.top = '0';
    modal.style.left = '0';
    modal.style.width = '100%';
    modal.style.height = '100%';
    modal.style.backgroundColor = 'rgba(0,0,0,0.7)';
    modal.style.display = 'flex';
    modal.style.alignItems = 'center';
    modal.style.justifyContent = 'center';
    modal.style.zIndex = '2000';
    modal.style.color = '#333';

    modal.innerHTML = `
        <div class="modal-content" style="background: white; padding: 30px; border-radius: 10px; max-width: 600px; width: 90%; max-height: 80vh; overflow-y: auto;">
            <div style="display: flex; justify-content: center; margin-bottom: 20px;">
                <img src="${recipe.image}" alt="${recipe.name}" style="max-width: 100%; max-height: 250px; border-radius: 5px; object-fit: cover;" onerror="this.onerror=null;this.src='https://placehold.co/400x250?text=图片加载失败';">
            </div>
            <h2 style="margin-top: 0;">${recipe.name}</h2>
            <p>${recipe.description}</p>

            <h3>所需食材:</h3>
            <ul>
                ${recipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
            </ul>

            <h3>制作步骤:</h3>
            <ol>
                ${recipe.instructions.map(step => `<li>${step}</li>`).join('')}
            </ol>

            <div style="margin-top: 20px; display: flex; justify-content: space-between; align-items: center;">
                <div>准备时间: ${recipe.prepTime}分钟</div>
                <div>难度: <span class="difficulty-${getDifficultyClass(recipe.difficulty)}">${recipe.difficulty}</span></div>
            </div>

            <button onclick="this.parentElement.parentElement.remove()"
                    style="margin-top: 20px; padding: 10px 20px; background-color: #e74c3c; color: white; border: none; border-radius: 5px; cursor: pointer;">
                关闭
            </button>
        </div>
    `;

    document.body.appendChild(modal);
}

// 设置事件监听器
function setupEventListeners() {
    const form = document.getElementById('recipeForm');
    if(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            addNewRecipe();
        });
    }
}

// 添加新食谱
function addNewRecipe() {
    const name = document.getElementById('recipeName').value;
    const desc = document.getElementById('recipeDesc').value;
    const image = document.getElementById('recipeImage').value || 'https://placehold.co/300x200?text=食谱图片';
    const ingredients = document.getElementById('ingredients').value.split('\n').filter(i => i.trim() !== '');
    const instructions = document.getElementById('instructions').value.split('\n').filter(i => i.trim() !== '');
    const prepTime = parseInt(document.getElementById('prepTime').value);
    const difficulty = document.getElementById('difficulty').value;

    const newRecipe = {
        id: recipes.length + 1,
        name,
        description: desc,
        image: image,
        ingredients,
        instructions,
        prepTime,
        difficulty
    };

    recipes.push(newRecipe);
    // 保存到本地存储
    localStorage.setItem('recipes', JSON.stringify(recipes));
    displayRecipes();

    // 清空表单
    document.getElementById('recipeForm').reset();

    alert('食谱已成功添加！');
}

// 平滑滚动到指定部分
function scrollToSection(sectionId) {
    const element = document.querySelector(sectionId);
    if(element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// 平滑滚动导航
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});