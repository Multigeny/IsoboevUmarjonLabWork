if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

function init() {
    const data = {
        name: 'Каталог товаров',
        hasChildren: true,
        items: [
            {
                name: 'Мойки',
                hasChildren: true,
                items: [
                    {
                        name: 'Ulgran',
                        hasChildren: true,
                        items: [
                            { name: 'Smth', hasChildren: false, items: [] },
                            { name: 'Smth', hasChildren: false, items: [] }
                        ]
                    },
                    {
                        name: 'Vigro Mramor', 
                        hasChildren: false,
                        items: []
                    },
                    {
                        name: 'Handmade',
                        hasChildren: true,
                        items: [
                            { name: 'Smth', hasChildren: false, items: [] },
                            { name: 'Smth', hasChildren: false, items: [] }
                        ]
                    }
                ]
            },
            {
                name: 'Фильтры',
                hasChildren: true,
                items: [
                    {
                        name: 'Ulgran',
                        hasChildren: true,
                        items: [
                            { name: 'Smth', hasChildren: false, items: [] },
                            { name: 'Smth', hasChildren: false, items: [] }
                        ]
                    },
                    {
                        name: 'Vigro Mramor',
                        hasChildren: false,
                        items: []
                    }
                ]
            }
        ]
    };

    const items = new ListItems(document.getElementById('list-items'), data);
    items.render();
    items.init();

    function ListItems(el, data) {
        this.el = el;
        this.data = data;

        this.init = function () {
            const parents = this.el.querySelectorAll('[data-parent]');
            parents.forEach(parent => {
                const open = parent.querySelector('[data-open]');
                if (open) {
                    open.addEventListener('click', (e) => {
                        e.stopPropagation();
                        this.toggleItems(parent);
                    });
                }
            });
        };

        this.render = function () {
            this.el.insertAdjacentHTML('beforeend', this.renderParent(this.data));
        };

        this.renderParent = function (element) {
            let html = `
                <div class="list-item" data-parent>
                    <div class="list-item__inner" data-open>
            `;

            if (element.hasChildren) {
                html += `<img src="img/chevron-down.png" class="list-item__arrow" alt="arrow">`;
            } else {
                html += `<span style="width: 16px; display:inline-block;"></span>`;
            }

            html += `<img src="img/folder.png" class="list-item__folder" alt="folder">`;
            html += `<span class="list-item__text">${element.name}</span>`;
            html += `</div>`;

            if (element.hasChildren) {
                html += `<div class="list-item__items">`;
                html += this.renderChildren(element.items);
                html += `</div>`;
            }

            html += `</div>`;
            return html;
        };

        this.renderChildren = function (items) {
            let html = '';
            items.forEach(item => {
                html += this.renderParent(item);
            });
            return html;
        };

        this.toggleItems = function (parent) {
            parent.classList.toggle('list-item_open');
        };
    }
}