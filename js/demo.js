let chartInstance = null;

// ページ読み込み時の初期化
document.addEventListener('DOMContentLoaded', function() {
    const fileInput = document.getElementById('fileInput');
    const uploadArea = document.getElementById('uploadArea');

    // ファイル選択時の処理
    fileInput.addEventListener('change', handleFileSelect);

    // ドラッグ&ドロップの処理
    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });

    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            fileInput.files = files;
            handleFileSelect({ target: { files: files } });
        }
    });
});

// ファイル選択処理
function handleFileSelect(e) {
    const file = e.target.files[0];

    if (!file) return;

    // ファイル名表示
    document.getElementById('fileName').textContent = file.name;
    document.getElementById('fileInfo').style.display = 'flex';

    // Excelファイルの読み込み
    const reader = new FileReader();

    reader.onload = function(event) {
        try {
            const data = new Uint8Array(event.target.result);
            const workbook = XLSX.read(data, { type: 'array' });

            // 最初のシートを取得
            const firstSheet = workbook.Sheets[workbook.SheetNames[0]];

            // JSONに変換
            const jsonData = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });

            // データを処理してグラフを表示
            processAndDisplayChart(jsonData);
        } catch (error) {
            alert('ファイルの読み込みに失敗しました: ' + error.message);
            console.error(error);
        }
    };

    reader.readAsArrayBuffer(file);
}

// データ処理とグラフ表示
function processAndDisplayChart(data) {
    // ヘッダー行を除外
    const headers = data[0];
    const rows = data.slice(1);

    // 空行を除外
    const validRows = rows.filter(row => row && row.length >= 2 && row[0] && row[1]);

    if (validRows.length === 0) {
        alert('有効なデータが見つかりません。Excelファイルの形式を確認してください。');
        return;
    }

    // ラベルと売上データを抽出
    const labels = validRows.map(row => String(row[0]));
    const salesData = validRows.map(row => {
        const value = parseFloat(String(row[1]).replace(/,/g, ''));
        return isNaN(value) ? 0 : value;
    });

    // 統計情報を計算
    const total = salesData.reduce((sum, val) => sum + val, 0);
    const average = total / salesData.length;
    const max = Math.max(...salesData);
    const min = Math.min(...salesData);

    // グラフセクションを表示
    document.getElementById('chartSection').style.display = 'block';

    // グラフを描画
    drawChart(labels, salesData);

    // 統計情報を表示
    displayStats(total, average, max, min);

    // グラフまでスクロール
    setTimeout(() => {
        document.getElementById('chartSection').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }, 100);
}

// グラフ描画
function drawChart(labels, data) {
    const ctx = document.getElementById('salesChart').getContext('2d');

    // 既存のグラフがあれば破棄
    if (chartInstance) {
        chartInstance.destroy();
    }

    // グラデーションを作成
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(102, 126, 234, 0.8)');
    gradient.addColorStop(1, 'rgba(118, 75, 162, 0.8)');

    chartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: '売上（円）',
                data: data,
                backgroundColor: gradient,
                borderColor: 'rgba(102, 126, 234, 1)',
                borderWidth: 2,
                borderRadius: 8,
                barThickness: 'flex',
                maxBarThickness: 60
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            aspectRatio: 2,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        font: {
                            size: 14,
                            weight: '600'
                        },
                        padding: 20
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14
                    },
                    bodyFont: {
                        size: 13
                    },
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            label += '¥' + context.parsed.y.toLocaleString();
                            return label;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '¥' + value.toLocaleString();
                        },
                        font: {
                            size: 12
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    ticks: {
                        font: {
                            size: 12
                        }
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// 統計情報表示
function displayStats(total, average, max, min) {
    const statsHTML = `
        <div class="stat-card">
            <div class="stat-label">合計売上</div>
            <div class="stat-value">¥${total.toLocaleString()}</div>
        </div>
        <div class="stat-card">
            <div class="stat-label">平均売上</div>
            <div class="stat-value">¥${Math.round(average).toLocaleString()}</div>
        </div>
        <div class="stat-card">
            <div class="stat-label">最高売上</div>
            <div class="stat-value">¥${max.toLocaleString()}</div>
        </div>
        <div class="stat-card">
            <div class="stat-label">最低売上</div>
            <div class="stat-value">¥${min.toLocaleString()}</div>
        </div>
    `;

    document.getElementById('stats').innerHTML = statsHTML;
}

// ファイルクリア
function clearFile() {
    document.getElementById('fileInput').value = '';
    document.getElementById('fileInfo').style.display = 'none';
    document.getElementById('chartSection').style.display = 'none';

    if (chartInstance) {
        chartInstance.destroy();
        chartInstance = null;
    }
}
