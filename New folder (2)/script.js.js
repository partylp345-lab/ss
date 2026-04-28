/**
 * ຟັງຊັ່ນຕົ້ນຕໍ່ສະຫຸ່ມ: ສະແດງ/ເຊື່ອງຂໍ້ຄວາມ
 * @param {Element} button - ປຸ່ມທີ່ຖືກກົດ
 */
function toggleMessage(button) {
    // ຄົ້ນຫາຂໍ້ຄວາມທີ່ຕ້ອງແສດງ (ສະ sibling ຂອງປຸ່ມ)
    const message = button.nextElementSibling;
    
    // ກວດເບິ່ງວ່າຂໍ້ຄວາມສະແດງຖືກກໍ່ຕັ້ງ
    const isHidden = message.style.display === 'none';
    
    if (isHidden) {
        // ສະແດງຂໍ້ຄວາມ ແລະ ປ່ຽນຂໍ້ຄວາມປຸ່ມ
        message.style.display = 'block';
        button.textContent = 'ເຊື່ອງຂໍ້ຄວາມ';
        button.classList.add('revealed');
    } else {
        // ເຊື່ອງຂໍ້ຄວາມ ແລະ ກຳຫນົດປຸ່ມກັບຕົ້ນສະບັບ
        message.style.display = 'none';
        button.textContent = 'ກົດເພື່ອອ່ານ';
        if (button.classList.contains('special-btn')) {
            button.textContent = 'ກົດເພື່ອຮັບຂໍ້ຄວາມສຸດທ້າຍ';
        }
        button.classList.remove('revealed');
    }
}

/**
 * ຟັງຊັ່ນເພີ່ມເຕີ່ມ: ເລີ່ມຕົ້ນໃນເວລາໂຫຼດຫນ້າ
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎉 ຍິນດີຕ້ອນຮັບ!');
    
    // ທີ່ຢູ່ទີ່ສາມາດເພີ່ມອົກຫຼາຍ functionality ທີ່ນີ້
    // ຕົວຢ່າງ: animations, transitions, ແລະອື່ນໆ
});

/**
 * ຟັງຊັ່ນເພີ່ມເຕີ່ມ: ໃຫ້ຄວາມສາມາດສະ keyboard
 */
document.addEventListener('keydown', function(event) {
    // ຖ້າຜູ້ໃຊ້ກົດ 'Escape' ເຊື່ອງຂໍ້ຄວາມທັງໝົດ
    if (event.key === 'Escape') {
        const messages = document.querySelectorAll('.hidden-message');
        const buttons = document.querySelectorAll('.reveal-btn');
        
        messages.forEach(msg => msg.style.display = 'none');
        buttons.forEach(btn => {
            btn.textContent = 'ກົດເພື່ອອ່ານ';
            if (btn.classList.contains('special-btn')) {
                btn.textContent = 'ກົດເພື່ອຮັບຂໍ້ຄວາມສຸດທ້າຍ';
            }
            btn.classList.remove('revealed');
        });
    }
});
