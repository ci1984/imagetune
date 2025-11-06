/**
 * ImageTune - 在线图片滤镜工具
 * 纯前端实现的图片滤镜应用
 */

class ImageTune {
    constructor() {
        // DOM 元素引用
        this.elements = {
            fileInput: document.getElementById('fileInput'),
            uploadBtn: document.getElementById('uploadBtn'),
            uploadArea: document.getElementById('uploadArea'),
            previewSection: document.getElementById('previewSection'),
            previewImage: document.getElementById('previewImage'),
            filterPanel: document.getElementById('filterPanel'),
            filterButtons: document.querySelectorAll('.filter-btn[data-filter]'),
            resetBtn: document.getElementById('resetBtn')
        };

        // 当前应用的滤镜
        this.currentFilter = 'original';

        // 初始化事件监听器
        this.initEventListeners();
    }

    /**
     * 初始化所有事件监听器
     */
    initEventListeners() {
        // 文件上传相关事件
        this.elements.uploadBtn.addEventListener('click', () => {
            this.elements.fileInput.click();
        });

        this.elements.fileInput.addEventListener('change', (e) => {
            this.handleFileSelect(e.target.files[0]);
        });

        // 拖拽上传事件
        this.elements.uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            this.elements.uploadArea.classList.add('dragover');
        });

        this.elements.uploadArea.addEventListener('dragleave', () => {
            this.elements.uploadArea.classList.remove('dragover');
        });

        this.elements.uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            this.elements.uploadArea.classList.remove('dragover');

            const files = e.dataTransfer.files;
            if (files.length > 0) {
                this.handleFileSelect(files[0]);
            }
        });

        // 点击上传区域触发文件选择
        this.elements.uploadArea.addEventListener('click', (e) => {
            if (e.target !== this.elements.uploadBtn) {
                this.elements.fileInput.click();
            }
        });

        // 滤镜按钮事件
        this.elements.filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filterType = button.getAttribute('data-filter');
                this.applyFilter(filterType, button);
            });
        });

        // 重置按钮事件
        this.elements.resetBtn.addEventListener('click', () => {
            this.resetFilters();
        });

        // 图片加载错误处理
        this.elements.previewImage.addEventListener('error', () => {
            this.showError('图片加载失败，请重试');
        });
    }

    /**
     * 处理文件选择
     * @param {File} file - 选择的文件
     */
    handleFileSelect(file) {
        if (!file) return;

        // 验证文件类型
        if (!this.isValidImageType(file.type)) {
            this.showError('请选择 JPG 或 PNG 格式的图片');
            return;
        }

        // 验证文件大小 (限制为 10MB)
        const maxSize = 10 * 1024 * 1024; // 10MB
        if (file.size > maxSize) {
            this.showError('图片文件过大，请选择小于 10MB 的图片');
            return;
        }

        // 读取并显示图片
        this.readAndDisplayImage(file);
    }

    /**
     * 验证图片文件类型
     * @param {string} fileType - 文件类型
     * @returns {boolean} - 是否为有效类型
     */
    isValidImageType(fileType) {
        const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
        return validTypes.includes(fileType);
    }

    /**
     * 读取并显示图片
     * @param {File} file - 图片文件
     */
    readAndDisplayImage(file) {
        const reader = new FileReader();

        reader.onload = (e) => {
            try {
                // 设置图片源
                this.elements.previewImage.src = e.target.result;

                // 显示预览区域和滤镜面板
                this.elements.previewSection.hidden = false;
                this.elements.filterPanel.hidden = false;

                // 重置滤镜状态
                this.resetFilters();

                // 滚动到预览区域
                this.scrollToPreview();

                console.log('图片上传成功:', file.name);
            } catch (error) {
                console.error('图片处理失败:', error);
                this.showError('图片处理失败，请重试');
            }
        };

        reader.onerror = () => {
            this.showError('图片读取失败，请重试');
        };

        // 开始读取文件
        reader.readAsDataURL(file);
    }

    /**
     * 应用滤镜效果
     * @param {string} filterType - 滤镜类型
     * @param {HTMLElement} button - 按钮元素
     */
    applyFilter(filterType, button) {
        if (filterType === this.currentFilter) return;

        try {
            // 移除所有滤镜类
            this.clearFilterClasses();

            // 如果不是原始状态，应用新的滤镜类
            if (filterType !== 'original') {
                this.elements.previewImage.classList.add(`filter-${filterType}`);
            }

            // 更新按钮状态
            this.updateButtonStates(button);

            // 更新当前滤镜
            this.currentFilter = filterType;

            console.log('滤镜已应用:', filterType);
        } catch (error) {
            console.error('滤镜应用失败:', error);
            this.showError('滤镜应用失败，请重试');
        }
    }

    /**
     * 清除所有滤镜类
     */
    clearFilterClasses() {
        const filterClasses = [
            'filter-original',
            'filter-grayscale',
            'filter-sepia',
            'filter-blur',
            'filter-high-contrast'
        ];

        filterClasses.forEach(className => {
            this.elements.previewImage.classList.remove(className);
        });
    }

    /**
     * 更新按钮激活状态
     * @param {HTMLElement} activeButton - 当前激活的按钮
     */
    updateButtonStates(activeButton) {
        // 移除所有按钮的激活状态
        this.elements.filterButtons.forEach(btn => {
            btn.classList.remove('active');
        });

        // 如果不是重置按钮，添加激活状态
        if (activeButton && !activeButton.id.includes('reset')) {
            activeButton.classList.add('active');
        }
    }

    /**
     * 重置所有滤镜效果
     */
    resetFilters() {
        try {
            // 清除所有滤镜类
            this.clearFilterClasses();

            // 重置当前滤镜状态
            this.currentFilter = 'original';

            // 更新按钮状态
            const originalButton = document.querySelector('[data-filter="original"]');
            if (originalButton) {
                this.updateButtonStates(originalButton);
            }

            console.log('滤镜已重置');
        } catch (error) {
            console.error('滤镜重置失败:', error);
            this.showError('滤镜重置失败，请重试');
        }
    }

    /**
     * 滚动到预览区域
     */
    scrollToPreview() {
        setTimeout(() => {
            this.elements.previewSection.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }, 300);
    }

    /**
     * 显示错误消息
     * @param {string} message - 错误消息
     */
    showError(message) {
        // 移除现有的错误消息
        this.removeErrorMessages();

        // 创建错误元素
        const errorElement = document.createElement('div');
        errorElement.className = 'error-message smooth-transition';
        errorElement.textContent = message;

        // 插入到上传区域之后
        this.elements.uploadArea.parentNode.insertBefore(
            errorElement,
            this.elements.uploadArea.nextSibling
        );

        // 3秒后自动移除
        setTimeout(() => {
            this.removeErrorMessages();
        }, 3000);

        console.error('应用错误:', message);
    }

    /**
     * 移除所有错误消息
     */
    removeErrorMessages() {
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(msg => msg.remove());
    }

    /**
     * 获取当前滤镜状态
     * @returns {string} - 当前滤镜名称
     */
    getCurrentFilter() {
        return this.currentFilter;
    }

    /**
     * 销毁实例，清理事件监听器
     */
    destroy() {
        // 移除所有事件监听器
        this.elements.uploadBtn.removeEventListener('click', () => {});
        this.elements.fileInput.removeEventListener('change', () => {});
        this.elements.resetBtn.removeEventListener('click', () => {});

        this.elements.filterButtons.forEach(button => {
            button.removeEventListener('click', () => {});
        });

        console.log('ImageTune 实例已销毁');
    }
}

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', () => {
    // 创建全局应用实例
    window.imageTune = new ImageTune();

    // 添加键盘快捷键支持
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + O: 打开文件选择
        if ((e.ctrlKey || e.metaKey) && e.key === 'o') {
            e.preventDefault();
            document.getElementById('fileInput').click();
        }

        // Ctrl/Cmd + R: 重置滤镜
        if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
            e.preventDefault();
            window.imageTune.resetFilters();
        }

        // ESC: 重置滤镜
        if (e.key === 'Escape') {
            window.imageTune.resetFilters();
        }
    });

    // 添加页面可见性变化监听
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            console.log('页面隐藏，暂停处理');
        } else {
            console.log('页面可见，恢复处理');
        }
    });

    console.log('ImageTune 应用初始化完成');
});

// 添加页面卸载前的清理
window.addEventListener('beforeunload', () => {
    if (window.imageTune) {
        window.imageTune.destroy();
    }
});

// 导出类供外部使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ImageTune;
}