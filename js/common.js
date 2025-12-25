// 儲存測驗結果 (支援多筆紀錄)
function saveQuizRecord(newRecord) {
    // 取得現有紀錄 (如果是空的就給一個空陣列)
    let history = JSON.parse(sessionStorage.getItem('quizHistory') || '[]');
    
    // 把新紀錄加到最前面
    history.unshift(newRecord);
    
    // 存回去
    sessionStorage.setItem('quizHistory', JSON.stringify(history));
}

// 取得所有紀錄
function getQuizRecords() {
    return JSON.parse(sessionStorage.getItem('quizHistory') || '[]');
}

// 隨機打亂陣列
function shuffleArray(array) {
    let newArr = [...array];
    for (let i = newArr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }
    return newArr;
}

// 解析複雜的 JSON 結構
function parseQuestionsFromData(data) {
    let qList = [];
    if (data.questionContent && Array.isArray(data.questionContent)) {
        // 當前的結構
        data.questionContent.forEach(group => {
            if (group.questions) qList = qList.concat(group.questions);
        });
    } else if (Array.isArray(data)) {
        // 純陣列
        qList = data;
    } else if (data.questions) {
        // 物件包陣列
        qList = data.questions;
    }
    return qList;
}

// 顯示簡單的 Alert Modal (依賴 layout.css 的 .modal 結構)
function showModal(title, message, confirmCallback) {
    const $modal = $('#universalModal');
    if ($modal.length === 0) {
        alert(message); // 如果沒放 modal HTML 就用 alert
        if(confirmCallback) confirmCallback();
        return;
    }
    
    $('#modalTitle').text(title);
    $('#modalDesc').html(message);
    
    // 綁定確認按鈕
    $('#modalConfirmBtn').off('click').on('click', function() {
        $modal.removeClass('is-visible');
        if (confirmCallback) confirmCallback();
    });
    
    // 綁定關閉
    $('#modalCloseBtn, .close-btn').off('click').on('click', function() {
        $modal.removeClass('is-visible');
    });

    $modal.addClass('is-visible');
}