/**
 * 现代化日期时间选择器组件
 * 统一全系统的日期/时间选择功能
 */

(function() {
    'use strict';

    // 全局配置
    const CONFIG = {
        primaryColor: '#C41E3A',
        primaryColorLight: 'rgba(196, 30, 58, 0.1)',
        primaryColorDark: '#A01830',
        animationDuration: 200,
        zIndex: 9999
    };

    // 月份名称
    const MONTHS = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
    const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六'];

    // 当前打开的日期选择器实例
    let currentPicker = null;

    /**
     * 日期选择器类
     */
    class DatePicker {
        constructor(inputElement, options = {}) {
            this.input = inputElement;
            this.options = {
                type: options.type || 'date', // date, time, datetime, year
                format: options.format || 'YYYY-MM-DD',
                placeholder: options.placeholder || '请选择日期',
                showToday: options.showToday !== false,
                yearRange: options.yearRange || 10, // 年份选择范围（前后各多少年）
                ...options
            };
            
            this.isOpen = false;
            this.currentDate = new Date();
            this.selectedDate = null;
            this.viewMode = this.options.type === 'year' ? 'year-select' : 'month'; // month, year, year-select
            
            this.init();
        }

        init() {
            // 设置输入框样式
            this.styleInput();
            
            // 绑定事件
            this.bindEvents();
            
            // 如果输入框有值，解析并设置选中日期
            if (this.input.value) {
                this.selectedDate = this.parseDate(this.input.value);
            }
        }

        styleInput() {
            const isYearPicker = this.options.type === 'year';
            const styles = {
                padding: isYearPicker ? '10px 36px 10px 12px' : '10px 36px 10px 12px',
                border: '1px solid var(--color-grey-200, #E8E8E8)',
                borderRadius: '8px',
                fontSize: '14px',
                fontFamily: 'inherit',
                transition: 'all 0.2s',
                backgroundColor: 'var(--color-white, #FFFFFF)',
                color: 'var(--color-grey-800, #262626)',
                cursor: 'pointer',
                backgroundImage: isYearPicker 
                    ? `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23737373' stroke-width='2'%3E%3Crect x='3' y='4' width='18' height='18' rx='2' ry='2'%3E%3C/rect%3E%3Cline x1='16' y1='2' x2='16' y2='6'%3E%3C/line%3E%3Cline x1='8' y1='2' x2='8' y2='6'%3E%3C/line%3E%3Cline x1='3' y1='10' x2='21' y2='10'%3E%3C/line%3E%3C/svg%3E")`
                    : `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23737373' stroke-width='2'%3E%3Crect x='3' y='4' width='18' height='18' rx='2' ry='2'%3E%3C/rect%3E%3Cline x1='16' y1='2' x2='16' y2='6'%3E%3C/line%3E%3Cline x1='8' y1='2' x2='8' y2='6'%3E%3C/line%3E%3Cline x1='3' y1='10' x2='21' y2='10'%3E%3C/line%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 12px center',
                backgroundSize: '16px 16px',
                appearance: 'none',
                WebkitAppearance: 'none'
            };

            Object.assign(this.input.style, styles);
            
            // 添加聚焦和悬停效果
            this.input.addEventListener('focus', () => {
                this.input.style.borderColor = CONFIG.primaryColor;
                this.input.style.boxShadow = `0 0 0 3px ${CONFIG.primaryColorLight}`;
            });
            
            this.input.addEventListener('blur', () => {
                if (!this.isOpen) {
                    this.input.style.borderColor = 'var(--color-grey-200, #E8E8E8)';
                    this.input.style.boxShadow = 'none';
                }
            });
            
            this.input.addEventListener('mouseenter', () => {
                if (!this.isOpen) {
                    this.input.style.borderColor = 'var(--color-grey-300, #D4D4D4)';
                }
            });
            
            this.input.addEventListener('mouseleave', () => {
                if (!this.isOpen) {
                    this.input.style.borderColor = 'var(--color-grey-200, #E8E8E8)';
                }
            });
        }

        bindEvents() {
            // 点击输入框打开选择器
            this.input.addEventListener('click', (e) => {
                e.preventDefault();
                this.open();
            });
            
            // 键盘输入
            this.input.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    this.close();
                } else if (e.key === 'Enter') {
                    if (this.isOpen) {
                        this.confirm();
                    }
                }
            });
            
            // 阻止表单提交
            this.input.addEventListener('mousedown', (e) => {
                e.preventDefault();
            });
        }

        open() {
            if (this.isOpen) return;
            
            // 关闭其他已打开的选择器
            if (currentPicker && currentPicker !== this) {
                currentPicker.close();
            }
            
            currentPicker = this;
            this.isOpen = true;
            this.createPicker();
            this.showPicker();
        }

        close() {
            if (!this.isOpen) return;
            
            this.isOpen = false;
            this.hidePicker();
            
            setTimeout(() => {
                if (this.pickerElement) {
                    this.pickerElement.remove();
                    this.pickerElement = null;
                }
            }, CONFIG.animationDuration);
            
            if (currentPicker === this) {
                currentPicker = null;
            }
            
            // 恢复输入框样式
            this.input.style.borderColor = 'var(--color-grey-200, #E8E8E8)';
            this.input.style.boxShadow = 'none';
        }

        createPicker() {
            if (this.pickerElement) return;
            
            this.pickerElement = document.createElement('div');
            this.pickerElement.className = 'modern-date-picker';
            this.pickerElement.style.cssText = `
                position: fixed;
                z-index: ${CONFIG.zIndex};
                background: white;
                border-radius: 12px;
                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
                opacity: 0;
                transform: translateY(-10px);
                transition: all ${CONFIG.animationDuration}ms ease;
                user-select: none;
            `;
            
            this.buildPickerContent();
            document.body.appendChild(this.pickerElement);
            this.positionPicker();
        }

        buildPickerContent() {
            const header = this.buildHeader();
            const body = this.buildBody();
            const footer = this.buildFooter();
            
            this.pickerElement.innerHTML = '';
            this.pickerElement.appendChild(header);
            this.pickerElement.appendChild(body);
            this.pickerElement.appendChild(footer);
        }

        buildHeader() {
            const header = document.createElement('div');
            header.style.cssText = `
                padding: 16px 20px;
                border-bottom: 1px solid var(--color-grey-100, #F5F5F5);
                display: flex;
                align-items: center;
                justify-content: space-between;
            `;
            
            const navContainer = document.createElement('div');
            navContainer.style.cssText = 'display: flex; align-items: center; gap: 12px;';
            
            // 上一月/年按钮
            const prevBtn = this.createNavButton('prev');
            prevBtn.addEventListener('click', () => this.navigate('prev'));
            
            // 月份/年份显示
            const titleBtn = document.createElement('button');
            titleBtn.className = 'date-picker-title';
            titleBtn.style.cssText = `
                font-size: 15px;
                font-weight: 600;
                color: var(--color-grey-800, #262626);
                background: none;
                border: none;
                cursor: pointer;
                padding: 6px 12px;
                border-radius: 6px;
                transition: all 0.2s;
                min-width: 140px;
                text-align: center;
            `;
            titleBtn.textContent = this.getTitleText();
            titleBtn.addEventListener('click', () => this.toggleViewMode());
            titleBtn.addEventListener('mouseenter', () => {
                titleBtn.style.backgroundColor = 'var(--color-grey-100, #F5F5F5)';
            });
            titleBtn.addEventListener('mouseleave', () => {
                titleBtn.style.backgroundColor = 'transparent';
            });
            
            // 下一月/年按钮
            const nextBtn = this.createNavButton('next');
            nextBtn.addEventListener('click', () => this.navigate('next'));
            
            navContainer.appendChild(prevBtn);
            navContainer.appendChild(titleBtn);
            navContainer.appendChild(nextBtn);
            
            header.appendChild(navContainer);
            
            this.titleButton = titleBtn;
            return header;
        }

        createNavButton(direction) {
            const btn = document.createElement('button');
            btn.className = `date-picker-nav-btn date-picker-nav-${direction}`;
            btn.style.cssText = `
                width: 32px;
                height: 32px;
                border: 1px solid var(--color-grey-200, #E8E8E8);
                background: white;
                border-radius: 6px;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.2s;
                color: var(--color-grey-600, #525252);
            `;
            
            const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            svg.setAttribute('width', '16');
            svg.setAttribute('height', '16');
            svg.setAttribute('viewBox', '0 0 24 24');
            svg.setAttribute('fill', 'none');
            svg.setAttribute('stroke', 'currentColor');
            svg.setAttribute('stroke-width', '2');
            
            const polyline = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
            if (direction === 'prev') {
                polyline.setAttribute('points', '15 18 9 12 15 6');
            } else {
                polyline.setAttribute('points', '9 18 15 12 9 6');
            }
            
            svg.appendChild(polyline);
            btn.appendChild(svg);
            
            btn.addEventListener('mouseenter', () => {
                btn.style.borderColor = CONFIG.primaryColor;
                btn.style.color = CONFIG.primaryColor;
                btn.style.backgroundColor = CONFIG.primaryColorLight;
            });
            
            btn.addEventListener('mouseleave', () => {
                btn.style.borderColor = 'var(--color-grey-200, #E8E8E8)';
                btn.style.color = 'var(--color-grey-600, #525252)';
                btn.style.backgroundColor = 'white';
            });
            
            return btn;
        }

        buildBody() {
            const body = document.createElement('div');
            body.className = 'date-picker-body';
            body.style.cssText = 'padding: 16px 20px;';
            
            if (this.viewMode === 'month') {
                this.buildMonthView(body);
            } else if (this.viewMode === 'year') {
                this.buildYearView(body);
            } else if (this.viewMode === 'year-select') {
                this.buildYearSelectView(body);
            }
            
            return body;
        }

        buildMonthView(container) {
            container.innerHTML = '';
            
            // 星期标题
            const weekdayHeader = document.createElement('div');
            weekdayHeader.style.cssText = `
                display: grid;
                grid-template-columns: repeat(7, 1fr);
                gap: 4px;
                margin-bottom: 8px;
            `;
            
            WEEKDAYS.forEach(day => {
                const dayEl = document.createElement('div');
                dayEl.style.cssText = `
                    text-align: center;
                    font-size: 12px;
                    font-weight: 600;
                    color: var(--color-grey-500, #737373);
                    padding: 8px 0;
                `;
                dayEl.textContent = day;
                weekdayHeader.appendChild(dayEl);
            });
            
            container.appendChild(weekdayHeader);
            
            // 日期网格
            const grid = document.createElement('div');
            grid.className = 'date-picker-grid';
            grid.style.cssText = `
                display: grid;
                grid-template-columns: repeat(7, 1fr);
                gap: 4px;
            `;
            
            const year = this.currentDate.getFullYear();
            const month = this.currentDate.getMonth();
            
            // 获取当月第一天是星期几
            const firstDay = new Date(year, month, 1).getDay();
            // 获取当月天数
            const daysInMonth = new Date(year, month + 1, 0).getDate();
            // 获取上月天数
            const daysInPrevMonth = new Date(year, month, 0).getDate();
            
            const today = new Date();
            
            // 上月日期
            for (let i = firstDay - 1; i >= 0; i--) {
                const dayEl = this.createDayElement(daysInPrevMonth - i, true, year, month - 1);
                grid.appendChild(dayEl);
            }
            
            // 当月日期
            for (let day = 1; day <= daysInMonth; day++) {
                const isToday = day === today.getDate() && 
                               month === today.getMonth() && 
                               year === today.getFullYear();
                
                const isSelected = this.selectedDate && 
                                  day === this.selectedDate.getDate() && 
                                  month === this.selectedDate.getMonth() && 
                                  year === this.selectedDate.getFullYear();
                
                const dayEl = this.createDayElement(day, false, year, month, isToday, isSelected);
                grid.appendChild(dayEl);
            }
            
            // 下月日期
            const totalCells = grid.children.length;
            const remainingCells = 42 - totalCells; // 6行 x 7列
            for (let day = 1; day <= remainingCells; day++) {
                const dayEl = this.createDayElement(day, true, year, month + 1);
                grid.appendChild(dayEl);
            }
            
            container.appendChild(grid);
        }

        createDayElement(day, isOtherMonth, year, month, isToday = false, isSelected = false) {
            const dayEl = document.createElement('div');
            dayEl.className = 'date-picker-day';
            dayEl.textContent = day;
            dayEl.style.cssText = `
                text-align: center;
                padding: 10px 0;
                font-size: 14px;
                border-radius: 6px;
                cursor: pointer;
                transition: all 0.2s;
                color: ${isOtherMonth ? 'var(--color-grey-400, #A3A3A3)' : 'var(--color-grey-800, #262626)'};
                background: ${isSelected ? CONFIG.primaryColor : 'transparent'};
                color: ${isSelected ? 'white' : dayEl.style.color};
                font-weight: ${isToday ? '700' : '500'};
                position: relative;
            `;
            
            if (isToday && !isSelected) {
                dayEl.style.border = `2px solid ${CONFIG.primaryColor}`;
                dayEl.style.padding = '8px 0';
            }
            
            dayEl.addEventListener('mouseenter', () => {
                if (!isSelected) {
                    dayEl.style.backgroundColor = CONFIG.primaryColorLight;
                }
            });
            
            dayEl.addEventListener('mouseleave', () => {
                if (!isSelected) {
                    dayEl.style.backgroundColor = 'transparent';
                }
            });
            
            dayEl.addEventListener('click', () => {
                if (isOtherMonth) {
                    // 切换到上月或下月
                    if (day > 15) {
                        this.navigate('prev');
                    } else {
                        this.navigate('next');
                    }
                    return;
                }
                
                this.selectedDate = new Date(year, month, day);
                this.input.value = this.formatDate(this.selectedDate);
                this.close();
            });
            
            return dayEl;
        }

        buildYearView(container) {
            container.innerHTML = '';
            
            const grid = document.createElement('div');
            grid.style.cssText = `
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 8px;
            `;
            
            const currentYear = new Date().getFullYear();
            
            for (let i = 0; i < 12; i++) {
                const monthEl = document.createElement('div');
                monthEl.className = 'date-picker-month-item';
                monthEl.textContent = MONTHS[i];
                monthEl.style.cssText = `
                    text-align: center;
                    padding: 16px 8px;
                    font-size: 14px;
                    border-radius: 8px;
                    cursor: pointer;
                    transition: all 0.2s;
                    color: var(--color-grey-700, #404040);
                    background: transparent;
                    font-weight: 500;
                `;
                
                const isCurrentMonth = i === this.currentDate.getMonth();
                if (isCurrentMonth) {
                    monthEl.style.border = `2px solid ${CONFIG.primaryColor}`;
                    monthEl.style.color = CONFIG.primaryColor;
                    monthEl.style.fontWeight = '600';
                }
                
                monthEl.addEventListener('mouseenter', () => {
                    if (!isCurrentMonth) {
                        monthEl.style.backgroundColor = CONFIG.primaryColorLight;
                    }
                });
                
                monthEl.addEventListener('mouseleave', () => {
                    if (!isCurrentMonth) {
                        monthEl.style.backgroundColor = 'transparent';
                    }
                });
                
                monthEl.addEventListener('click', () => {
                    this.currentDate.setMonth(i);
                    this.viewMode = 'month';
                    this.refreshPicker();
                });
                
                grid.appendChild(monthEl);
            }
            
            container.appendChild(grid);
        }

        buildYearSelectView(container) {
            container.innerHTML = '';
            
            const grid = document.createElement('div');
            grid.style.cssText = `
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 8px;
                max-height: 280px;
                overflow-y: auto;
                padding: 4px;
            `;
            
            const currentYear = new Date().getFullYear();
            const selectedYear = this.selectedDate ? this.selectedDate.getFullYear() : currentYear;
            const range = this.options.yearRange;
            const startYear = currentYear - range;
            const endYear = currentYear + range;
            
            for (let year = startYear; year <= endYear; year++) {
                const yearEl = document.createElement('div');
                yearEl.className = 'date-picker-year-item';
                yearEl.textContent = `${year}年`;
                yearEl.style.cssText = `
                    text-align: center;
                    padding: 14px 8px;
                    font-size: 14px;
                    border-radius: 8px;
                    cursor: pointer;
                    transition: all 0.2s;
                    color: var(--color-grey-700, #404040);
                    background: transparent;
                    font-weight: 500;
                    border: 1px solid transparent;
                `;
                
                const isSelected = year === selectedYear;
                const isCurrentYear = year === currentYear;
                
                if (isSelected) {
                    yearEl.style.background = CONFIG.primaryColor;
                    yearEl.style.color = 'white';
                    yearEl.style.fontWeight = '600';
                    yearEl.style.border = '1px solid transparent';
                } else if (isCurrentYear) {
                    yearEl.style.border = `2px solid ${CONFIG.primaryColor}`;
                    yearEl.style.color = CONFIG.primaryColor;
                    yearEl.style.fontWeight = '600';
                    yearEl.style.padding = '12px 8px';
                }
                
                yearEl.addEventListener('mouseenter', () => {
                    if (!isSelected) {
                        yearEl.style.backgroundColor = CONFIG.primaryColorLight;
                    }
                });
                
                yearEl.addEventListener('mouseleave', () => {
                    if (!isSelected) {
                        yearEl.style.backgroundColor = 'transparent';
                    }
                });
                
                yearEl.addEventListener('click', () => {
                    this.selectedDate = new Date(year, 0, 1);
                    this.input.value = `${year}年度`;
                    this.close();
                });
                
                grid.appendChild(yearEl);
            }
            
            container.appendChild(grid);
        }

        buildFooter() {
            const footer = document.createElement('div');
            footer.className = 'date-picker-footer';
            footer.style.cssText = `
                padding: 12px 20px;
                border-top: 1px solid var(--color-grey-100, #F5F5F5);
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 8px;
            `;
            
            const leftButtons = document.createElement('div');
            leftButtons.style.cssText = 'display: flex; gap: 8px;';
            
            // 今日按钮（年份选择模式不显示）
            if (this.options.showToday && this.options.type !== 'year') {
                const todayBtn = document.createElement('button');
                todayBtn.className = 'date-picker-today-btn';
                todayBtn.textContent = '今日';
                todayBtn.style.cssText = `
                    padding: 8px 16px;
                    border: 1px solid ${CONFIG.primaryColor};
                    background: transparent;
                    color: ${CONFIG.primaryColor};
                    border-radius: 6px;
                    font-size: 13px;
                    font-weight: 500;
                    cursor: pointer;
                    transition: all 0.2s;
                `;
                
                todayBtn.addEventListener('mouseenter', () => {
                    todayBtn.style.backgroundColor = CONFIG.primaryColorLight;
                });
                
                todayBtn.addEventListener('mouseleave', () => {
                    todayBtn.style.backgroundColor = 'transparent';
                });
                
                todayBtn.addEventListener('click', () => {
                    this.selectedDate = new Date();
                    this.input.value = this.formatDate(this.selectedDate);
                    this.close();
                });
                
                leftButtons.appendChild(todayBtn);
            }
            
            const rightButtons = document.createElement('div');
            rightButtons.style.cssText = 'display: flex; gap: 8px;';
            
            // 取消按钮
            const cancelBtn = document.createElement('button');
            cancelBtn.className = 'date-picker-cancel-btn';
            cancelBtn.textContent = '取消';
            cancelBtn.style.cssText = `
                padding: 8px 16px;
                border: 1px solid var(--color-grey-300, #D4D4D4);
                background: white;
                color: var(--color-grey-700, #404040);
                border-radius: 6px;
                font-size: 13px;
                font-weight: 500;
                cursor: pointer;
                transition: all 0.2s;
            `;
            
            cancelBtn.addEventListener('mouseenter', () => {
                cancelBtn.style.backgroundColor = 'var(--color-grey-50, #FAFAFA)';
                cancelBtn.style.borderColor = 'var(--color-grey-400, #A3A3A3)';
            });
            
            cancelBtn.addEventListener('mouseleave', () => {
                cancelBtn.style.backgroundColor = 'white';
                cancelBtn.style.borderColor = 'var(--color-grey-300, #D4D4D4)';
            });
            
            cancelBtn.addEventListener('click', () => this.close());
            
            // 确定按钮
            const confirmBtn = document.createElement('button');
            confirmBtn.className = 'date-picker-confirm-btn';
            confirmBtn.textContent = '确定';
            confirmBtn.style.cssText = `
                padding: 8px 20px;
                border: none;
                background: ${CONFIG.primaryColor};
                color: white;
                border-radius: 6px;
                font-size: 13px;
                font-weight: 500;
                cursor: pointer;
                transition: all 0.2s;
            `;
            
            confirmBtn.addEventListener('mouseenter', () => {
                confirmBtn.style.backgroundColor = CONFIG.primaryColorDark;
                confirmBtn.style.boxShadow = `0 4px 12px ${CONFIG.primaryColorLight}`;
            });
            
            confirmBtn.addEventListener('mouseleave', () => {
                confirmBtn.style.backgroundColor = CONFIG.primaryColor;
                confirmBtn.style.boxShadow = 'none';
            });
            
            confirmBtn.addEventListener('click', () => this.confirm());
            
            rightButtons.appendChild(cancelBtn);
            rightButtons.appendChild(confirmBtn);
            
            footer.appendChild(leftButtons);
            footer.appendChild(rightButtons);
            
            return footer;
        }

        showPicker() {
            if (!this.pickerElement) return;
            
            requestAnimationFrame(() => {
                this.pickerElement.style.opacity = '1';
                this.pickerElement.style.transform = 'translateY(0)';
            });
        }

        hidePicker() {
            if (!this.pickerElement) return;
            
            this.pickerElement.style.opacity = '0';
            this.pickerElement.style.transform = 'translateY(-10px)';
        }

        positionPicker() {
            if (!this.pickerElement) return;
            
            const rect = this.input.getBoundingClientRect();
            const pickerWidth = this.options.type === 'year' ? 360 : 320;
            const pickerHeight = this.options.type === 'year' ? 400 : 380;
            
            let left = rect.left;
            let top = rect.bottom + 8;
            
            // 确保不超出右边界
            if (left + pickerWidth > window.innerWidth) {
                left = window.innerWidth - pickerWidth - 16;
            }
            
            // 确保不超出下边界
            if (top + pickerHeight > window.innerHeight) {
                top = rect.top - pickerHeight - 8;
            }
            
            // 确保不超出左边界
            if (left < 16) {
                left = 16;
            }
            
            // 确保不超出上边界
            if (top < 16) {
                top = 16;
            }
            
            this.pickerElement.style.left = left + 'px';
            this.pickerElement.style.top = top + 'px';
            this.pickerElement.style.width = pickerWidth + 'px';
        }

        navigate(direction) {
            if (this.viewMode === 'month') {
                if (direction === 'prev') {
                    this.currentDate.setMonth(this.currentDate.getMonth() - 1);
                } else {
                    this.currentDate.setMonth(this.currentDate.getMonth() + 1);
                }
            } else if (this.viewMode === 'year') {
                if (direction === 'prev') {
                    this.currentDate.setFullYear(this.currentDate.getFullYear() - 1);
                } else {
                    this.currentDate.setFullYear(this.currentDate.getFullYear() + 1);
                }
            } else if (this.viewMode === 'year-select') {
                // 年份选择模式下，翻页以20年为单位
                const currentYear = new Date().getFullYear();
                const range = this.options.yearRange;
                const step = range * 2;
                if (direction === 'prev') {
                    this.options.yearRange = range + step;
                } else {
                    this.options.yearRange = Math.max(10, range - step);
                }
            }
            
            this.refreshPicker();
        }

        toggleViewMode() {
            if (this.viewMode === 'month') {
                this.viewMode = 'year';
            } else {
                this.viewMode = 'month';
            }
            
            this.refreshPicker();
        }

        refreshPicker() {
            if (!this.pickerElement) return;
            
            // 更新标题
            this.titleButton.textContent = this.getTitleText();
            
            // 重建内容
            const body = this.buildBody();
            const oldBody = this.pickerElement.querySelector('.date-picker-body');
            if (oldBody) {
                this.pickerElement.replaceChild(body, oldBody);
            }
        }

        getTitleText() {
            if (this.viewMode === 'month') {
                return `${this.currentDate.getFullYear()}年 ${MONTHS[this.currentDate.getMonth()]}`;
            } else if (this.viewMode === 'year') {
                return `${this.currentDate.getFullYear()}年`;
            } else if (this.viewMode === 'year-select') {
                const currentYear = new Date().getFullYear();
                const range = this.options.yearRange;
                return `${currentYear - range} - ${currentYear + range}年`;
            }
        }

        confirm() {
            if (this.selectedDate) {
                this.input.value = this.formatDate(this.selectedDate);
            }
            this.close();
        }

        formatDate(date) {
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            return `${year}-${month}-${day}`;
        }

        parseDate(dateString) {
            if (!dateString) return null;
            
            const parts = dateString.split('-');
            if (parts.length === 3) {
                return new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
            }
            
            return new Date(dateString);
        }
    }

    /**
     * 初始化所有日期选择器
     */
    function initAllDatePickers() {
        // 查找所有 type="date" 的输入框
        const dateInputs = document.querySelectorAll('input[type="date"]');
        
        dateInputs.forEach(input => {
            // 跳过已经初始化的
            if (input.dataset.datePickerInitialized) return;
            
            // 创建日期选择器
            new DatePicker(input);
            input.dataset.datePickerInitialized = 'true';
            
            // 移除原生日期选择器的点击行为
            input.addEventListener('click', (e) => {
                e.preventDefault();
            });
        });

        // 查找所有年份选择器输入框
        const yearInputs = document.querySelectorAll('.year-picker-input, input[data-year-picker="true"]');
        
        yearInputs.forEach(input => {
            // 跳过已经初始化的
            if (input.dataset.yearPickerInitialized) return;
            
            // 创建年份选择器
            new DatePicker(input, {
                type: 'year',
                format: 'YYYY',
                placeholder: '请选择年份',
                showToday: false,
                yearRange: 10
            });
            input.dataset.yearPickerInitialized = 'true';
        });
    }

    /**
     * 全局键盘事件处理
     */
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && currentPicker) {
            currentPicker.close();
        }
    });

    /**
     * 点击外部关闭选择器
     */
    document.addEventListener('click', (e) => {
        if (currentPicker && !currentPicker.pickerElement?.contains(e.target) && e.target !== currentPicker.input) {
            currentPicker.close();
        }
    });

    /**
     * 窗口大小改变时重新定位
     */
    window.addEventListener('resize', () => {
        if (currentPicker && currentPicker.isOpen) {
            currentPicker.positionPicker();
        }
    });

    // 页面加载完成后初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAllDatePickers);
    } else {
        initAllDatePickers();
    }

    // 暴露到全局
    window.DatePicker = DatePicker;
    window.initAllDatePickers = initAllDatePickers;

})();
