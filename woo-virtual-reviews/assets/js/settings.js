jQuery(document).ready(function ($) {
    'use strict';
    $('.wvr-color-picker').wpColorPicker();
    $('.vi-ui.menu .item').viTab({history: true});
    $('.wvr-dropdown').each(function () {
        var placeholder = $(this).attr('placeholder');
        $(this).viDropdown({placeholder: placeholder});
    });
});
