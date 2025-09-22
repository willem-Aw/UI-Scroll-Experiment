document.addEventListener('DOMContentLoaded', function () {
    const leftItems = document.querySelectorAll('[data-left] [item]');
    const rightItems = document.querySelectorAll('[data-right] [item]');
    const leftContainer = document.querySelector('[data-left]');
    const scrollIndicator = document.querySelector('.scroll-indicator');

    // Show scroll indicator initially
    setTimeout(() => {
        scrollIndicator.style.opacity = '0';
        setTimeout(() => {
            scrollIndicator.style.display = 'none';
        }, 300);
    }, 3000);

    // Dynamic function to set initial classes
    function setInitialClasses() {
        const totalItems = rightItems.length;

        rightItems.forEach((item, index) => {
            // Remove all animation classes first
            item.classList.remove('prev', 'active', 'next', 'far-prev', 'far-next');

            // Calculate position (0-based index)
            const position = index + 1; // Convert to 1-based to match data attributes

            if (position === 1) {
                item.classList.add('prev');
            } else if (position === 2) {
                item.classList.add('active');
            } else if (position === 3) {
                item.classList.add('next');
            }
            // Handle additional items for far positions if they exist
            else if (position === 4) {
                item.classList.add('far-next');
            } else if (position === totalItems && totalItems > 3) {
                item.classList.add('far-prev');
            }
            // All other items remain hidden by default
        });
    }

    // Function to update active item
    function updateActiveItem() {
        const leftContainerRect = leftContainer.getBoundingClientRect();
        const containerMiddle = leftContainerRect.top + (leftContainerRect.height / 2);

        let closestItem = null;
        let closestDistance = Infinity;
        let closestIndex = -1;

        // Find which item is closest to the middle of the container
        leftItems.forEach((item, index) => {
            const itemRect = item.getBoundingClientRect();
            const itemMiddle = itemRect.top + (itemRect.height / 2);
            const distance = Math.abs(containerMiddle - itemMiddle);

            if (distance < closestDistance) {
                closestDistance = distance;
                closestItem = item;
                closestIndex = index;
            }
        });

        // Update active class
        if (closestItem) {
            leftItems.forEach(item => item.classList.remove('active'));
            closestItem.classList.add('active');

            // Get the active item ID (1-based)
            const activeItemId = parseInt(closestItem.getAttribute('data-leftitem'));

            // Update right items with animation classes
            updateRightItemsAnimation(activeItemId);
        }
    }

    // Dynamic function to update right items animation
    function updateRightItemsAnimation(activeItemId) {
        const totalItems = rightItems.length;

        rightItems.forEach(item => {
            const itemId = parseInt(item.getAttribute('data-rightitem'));
            item.classList.remove('prev', 'active', 'next', 'far-prev', 'far-next');

            if (itemId === activeItemId) {
                item.classList.add('active');
            }
            // Handle previous item (with wrap-around)
            else if (itemId === (activeItemId - 1 > 0 ? activeItemId - 1 : totalItems)) {
                item.classList.add('prev');
            }
            // Handle next item (with wrap-around)
            else if (itemId === (activeItemId + 1 <= totalItems ? activeItemId + 1 : 1)) {
                item.classList.add('next');
            }
            // Handle items further away for more complex animations
            else if (itemId === (activeItemId - 2 > 0 ? activeItemId - 2 : totalItems - (1 - activeItemId))) {
                item.classList.add('far-prev');
            }
            else if (itemId === (activeItemId + 2 <= totalItems ? activeItemId + 2 : 1 + (activeItemId - totalItems))) {
                item.classList.add('far-next');
            }
        });
    }

    // Initial setup
    setInitialClasses();
    updateActiveItem();

    // Update on scroll
    leftContainer.addEventListener('scroll', updateActiveItem);

    // Also update on window resize
    window.addEventListener('resize', updateActiveItem);

    // Add click functionality to items
    leftItems.forEach(item => {
        item.addEventListener('click', function () {
            // Scroll to make this item centered
            const containerHeight = leftContainer.clientHeight;
            const itemTop = this.offsetTop;
            const itemHeight = this.clientHeight;

            leftContainer.scrollTo({
                top: itemTop - (containerHeight / 2) + (itemHeight / 2),
                behavior: 'smooth'
            });
        });
    });
});