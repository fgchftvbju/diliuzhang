// 全局变量存储图表实例
let stockChart, salesMainChart, salesInsetChart, programmingChart, quadraticChart, tangentChart;

// 初始数据
const originalData = {
    stock: {
        labels: [],
        prices: [100.0, 100.2, 101.0, 100.5, 100.8, 102.0, 101.5, 101.8, 
                101.3, 100.9, 100.0, 99.5, 100.0, 99.8, 100.5, 101.2, 101.0, 101.5, 102.5, 
                103.0, 102.8, 102.5, 102.0, 101.5, 101.8]
    },
    sales: {
        months: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
        national: [50, 55, 60, 65, 75, 80, 85, 90, 80, 70, 65, 70],
        east: [20, 22, 25, 28, 30, 35, 38, 40, 35, 30, 28, 30]
    },
    programming: {
        languages: ['Python', 'JavaScript', 'Java', 'C#', 'Go', 'TypeScript'],
        votes: [450, 380, 290, 180, 120, 90]
    }
};

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeCharts();
    initializeEventListeners();
    createProgrammingInputs();
});

// 初始化事件监听器
function initializeEventListeners() {
    // 股票价格滑块
    document.getElementById('stockMultiplier').addEventListener('input', function() {
        document.getElementById('stockMultiplierValue').textContent = this.value;
    });
    
    document.getElementById('stockVolatility').addEventListener('input', function() {
        document.getElementById('stockVolatilityValue').textContent = this.value;
    });
    
    // 创建销量输入框
    createSalesInputs();
    
    // 正切函数滑块
    document.getElementById('tangentFreq').addEventListener('input', function() {
        document.getElementById('tangentFreqValue').textContent = this.value;
    });
    
    document.getElementById('tangentAmp').addEventListener('input', function() {
        document.getElementById('tangentAmpValue').textContent = this.value;
    });
}

// 创建编程语言输入框
function createProgrammingInputs() {
    const container = document.getElementById('programmingInputs');
    container.innerHTML = '';
    
    originalData.programming.languages.forEach((lang, index) => {
        const col = document.createElement('div');
        col.className = 'col-md-4 mb-2';
        col.innerHTML = `
            <label for="lang_${index}">${lang}：</label>
            <input type="number" id="lang_${index}" class="form-control" value="${originalData.programming.votes[index]}" min="0">
        `;
        container.appendChild(col);
    });
}

// 创建销量输入框
function createSalesInputs() {
    const container = document.getElementById('salesInputs');
    container.innerHTML = '';
    
    originalData.sales.months.forEach((month, index) => {
        const col = document.createElement('div');
        col.className = 'col-md-4 col-sm-6 mb-2';
        col.innerHTML = `
            <label for="sales_${index}">${month}：</label>
            <input type="number" id="sales_${index}" class="form-control" value="${originalData.sales.national[index]}" min="0">
        `;
        container.appendChild(col);
    });
}

// 初始化所有图表
function initializeCharts() {
    // 生成时间标签
    const baseDate = new Date('2025-01-01T00:00:00');
    for (let i = 0; i < 25; i++) {
        const date = new Date(baseDate.getTime() + i * 2 * 60 * 60 * 1000);
        originalData.stock.labels.push(date);
    }
    
    initializeStockChart();
    initializeSalesCharts();
    initializeProgrammingChart();
    initializeQuadraticChart();
    initializeTangentChart();
}

// 初始化股票价格图表
function initializeStockChart() {
    const ctx = document.getElementById('stockChart').getContext('2d');
    stockChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: originalData.stock.labels,
            datasets: [{
                label: '股票价格',
                data: [...originalData.stock.prices],
                borderColor: 'green',
                backgroundColor: 'rgba(0, 255, 0, 0.1)',
                borderWidth: 2,
                pointRadius: 4,
                pointBackgroundColor: 'green',
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: '48小时股票价格走势图',
                    font: {
                        size: 16,
                        weight: 'bold'
                    }
                },
                legend: {
                    display: true
                }
            },
            scales: {
                x: {
                    type: 'time',
                    time: {
                        unit: 'hour',
                        displayFormats: {
                            hour: 'MM-dd HH:mm'
                        }
                    },
                    title: {
                        display: true,
                        text: '时间'
                    },
                    grid: {
                        display: true,
                        alpha: 0.3
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: '价格'
                    },
                    grid: {
                        display: true,
                        alpha: 0.3
                    }
                }
            },
            interaction: {
                mode: 'index',
                intersect: false
            }
        }
    });
}

// 初始化销量图表
function initializeSalesCharts() {
    // 主图表
    const mainCtx = document.getElementById('salesMainChart').getContext('2d');
    salesMainChart = new Chart(mainCtx, {
        type: 'line',
        data: {
            labels: originalData.sales.months,
            datasets: [{
                label: '全国总销量',
                data: [...originalData.sales.national],
                borderColor: 'blue',
                backgroundColor: 'rgba(0, 0, 255, 0.1)',
                borderWidth: 2,
                pointRadius: 6,
                pointBackgroundColor: 'blue',
                pointStyle: 'square',
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: '2025年月度销量分析',
                    font: {
                        size: 16,
                        weight: 'bold'
                    }
                },
                legend: {
                    display: true
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: '月份'
                    },
                    grid: {
                        display: true,
                        alpha: 0.3
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: '销量'
                    },
                    grid: {
                        display: true,
                        alpha: 0.3
                    }
                }
            },
            interaction: {
                mode: 'index',
                intersect: false
            }
        }
    });
    
    // 嵌入小图表
    const insetCtx = document.getElementById('salesInsetChart').getContext('2d');
    salesInsetChart = new Chart(insetCtx, {
        type: 'line',
        data: {
            labels: originalData.sales.months,
            datasets: [{
                label: '华东区销量',
                data: [...originalData.sales.east],
                borderColor: 'red',
                backgroundColor: 'rgba(255, 0, 0, 0.1)',
                borderWidth: 1.5,
                pointRadius: 3,
                pointBackgroundColor: 'red',
                pointStyle: 'circle',
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: '华东区销量',
                    font: {
                        size: 10,
                        weight: 'bold'
                    }
                },
                legend: {
                    display: true,
                    labels: {
                        font: {
                            size: 8
                        }
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        font: {
                            size: 8
                        }
                    },
                    grid: {
                        display: true,
                        alpha: 0.3
                    }
                },
                y: {
                    ticks: {
                        font: {
                            size: 8
                        }
                    },
                    grid: {
                        display: true,
                        alpha: 0.3
                    }
                }
            },
            interaction: {
                mode: 'index',
                intersect: false
            }
        }
    });
}

// 初始化编程语言图表
function initializeProgrammingChart() {
    const ctx = document.getElementById('programmingChart').getContext('2d');
    programmingChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: originalData.programming.languages,
            datasets: [{
                label: '得票数',
                data: [...originalData.programming.votes],
                backgroundColor: 'rgba(135, 206, 235, 0.8)',
                borderColor: 'rgba(135, 206, 235, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: {
                title: {
                    display: true,
                    text: '2025年最受欢迎编程语言投票结果',
                    font: {
                        size: 16,
                        weight: 'bold'
                    }
                },
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: '得票数'
                    },
                    grid: {
                        display: true,
                        alpha: 0.3
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: '编程语言'
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// 初始化二次函数图表
function initializeQuadraticChart() {
    const ctx = document.getElementById('quadraticChart').getContext('2d');
    const x = [];
    const y = [];
    for (let i = -5; i <= 5; i += 0.1) {
        x.push(i);
        y.push(i * i);
    }
    
    quadraticChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: x,
            datasets: [{
                label: 'y = x²',
                data: y,
                borderColor: 'blue',
                backgroundColor: 'rgba(0, 0, 255, 0.1)',
                borderWidth: 2,
                pointRadius: 0,
                tension: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: '二次函数',
                    font: {
                        size: 16,
                        weight: 'bold'
                    }
                },
                legend: {
                    display: true
                }
            },
            scales: {
                x: {
                    type: 'linear',
                    title: {
                        display: true,
                        text: 'x'
                    },
                    grid: {
                        display: true,
                        alpha: 0.3
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'y'
                    },
                    min: -1,
                    max: 25,
                    grid: {
                        display: true,
                        alpha: 0.3
                    }
                }
            }
        }
    });
}

// 初始化正切函数图表
function initializeTangentChart() {
    const ctx = document.getElementById('tangentChart').getContext('2d');
    const x = [];
    const y = [];
    for (let i = -Math.PI + 0.1; i <= Math.PI - 0.1; i += 0.01) {
        x.push(i);
        const tanValue = Math.tan(i);
        y.push(Math.max(-4, Math.min(4, tanValue))); // 限制范围
    }
    
    tangentChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: x,
            datasets: [{
                label: 'y = tan(x)',
                data: y,
                borderColor: 'red',
                backgroundColor: 'rgba(255, 0, 0, 0.1)',
                borderWidth: 2,
                pointRadius: 0,
                tension: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: '正切函数',
                    font: {
                        size: 16,
                        weight: 'bold'
                    }
                },
                legend: {
                    display: true
                }
            },
            scales: {
                x: {
                    type: 'linear',
                    title: {
                        display: true,
                        text: 'x'
                    },
                    ticks: {
                        callback: function(value) {
                            const pi = Math.PI;
                            if (Math.abs(value + pi) < 0.01) return '-π';
                            if (Math.abs(value + pi/2) < 0.01) return '-π/2';
                            if (Math.abs(value) < 0.01) return '0';
                            if (Math.abs(value - pi/2) < 0.01) return 'π/2';
                            if (Math.abs(value - pi) < 0.01) return 'π';
                            return value.toFixed(2);
                        }
                    },
                    grid: {
                        display: true,
                        alpha: 0.3
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'y'
                    },
                    min: -4,
                    max: 4,
                    grid: {
                        display: true,
                        alpha: 0.3
                    }
                }
            }
        }
    });
}

// 更新股票图表
function updateStockChart() {
    const multiplier = parseFloat(document.getElementById('stockMultiplier').value);
    const volatility = parseInt(document.getElementById('stockVolatility').value);
    
    const newPrices = originalData.stock.prices.map((price, index) => {
        let newPrice = price * multiplier;
        if (volatility > 0) {
            const randomChange = (Math.random() - 0.5) * volatility;
            newPrice += randomChange;
        }
        return Math.max(newPrice, 1); // 确保价格不会为负
    });
    
    stockChart.data.datasets[0].data = newPrices;
    stockChart.update();
}

// 更新销量图表
function updateSalesCharts() {
    const newNational = [];
    const newEast = [];
    
    for (let i = 0; i < originalData.sales.months.length; i++) {
        const nationalInput = document.getElementById(`sales_${i}`);
        const nationalValue = parseInt(nationalInput.value) || 0;
        newNational.push(nationalValue);
        
        // 华东区销量基于全国销量按比例计算
        const eastRatio = originalData.sales.east[i] / originalData.sales.national[i];
        newEast.push(Math.round(nationalValue * eastRatio));
    }
    
    salesMainChart.data.datasets[0].data = newNational;
    salesMainChart.update();
    
    salesInsetChart.data.datasets[0].data = newEast;
    salesInsetChart.update();
}

// 更新编程语言图表
function updateProgrammingChart() {
    const newVotes = [];
    for (let i = 0; i < originalData.programming.languages.length; i++) {
        const input = document.getElementById(`lang_${i}`);
        newVotes.push(parseInt(input.value) || 0);
    }
    
    programmingChart.data.datasets[0].data = newVotes;
    programmingChart.update();
}

// 更新二次函数图表
function updateQuadraticChart() {
    const a = parseFloat(document.getElementById('quadraticA').value);
    const b = parseFloat(document.getElementById('quadraticB').value);
    const c = parseFloat(document.getElementById('quadraticC').value);
    
    const x = [];
    const y = [];
    for (let i = -5; i <= 5; i += 0.1) {
        x.push(i);
        y.push(a * i * i + b * i + c);
    }
    
    quadraticChart.data.labels = x;
    quadraticChart.data.datasets[0].data = y;
    quadraticChart.data.datasets[0].label = `y = ${a}x² + ${b}x + ${c}`;
    quadraticChart.update();
}

// 更新正切函数图表
function updateTangentChart() {
    const freq = parseFloat(document.getElementById('tangentFreq').value);
    const amp = parseFloat(document.getElementById('tangentAmp').value);
    
    const x = [];
    const y = [];
    for (let i = -Math.PI + 0.1; i <= Math.PI - 0.1; i += 0.01) {
        x.push(i);
        const tanValue = amp * Math.tan(freq * i);
        y.push(Math.max(-4, Math.min(4, tanValue))); // 限制范围
    }
    
    tangentChart.data.labels = x;
    tangentChart.data.datasets[0].data = y;
    tangentChart.data.datasets[0].label = `y = ${amp} × tan(${freq}x)`;
    tangentChart.update();
}