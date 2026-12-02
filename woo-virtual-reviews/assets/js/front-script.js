jQuery(document).ready(function ($) {
    'use strict';
    var params = window.wvrFrontParams || {};

    function insertIntoComment(value) {
        var ta = document.querySelector('textarea#comment');
        if (!ta) {
            return;
        }
        ta.focus();
        var start = typeof ta.selectionStart === 'number' ? ta.selectionStart : ta.value.length;
        var end = typeof ta.selectionEnd === 'number' ? ta.selectionEnd : ta.value.length;
        if (typeof ta.setRangeText === 'function') {
            ta.setRangeText(value, start, end, 'end');
        } else {
            ta.value = ta.value.slice(0, start) + value + ta.value.slice(end);
            ta.selectionStart = ta.selectionEnd = start + value.length;
        }
        $(ta).trigger('input').trigger('change');
    }

    if ($(document).width() > 800) {
        $('.wvr-desktop-style').show();
        $('.wvr-mobile-style').hide();
    } else {
        $('.wvr-desktop-style').hide();
        $('.wvr-mobile-style').show();
    }

    $('.wvr-customer-select').on('change', function () {
        var value = $(this).val();
        if (!value) {
            return;
        }
        insertIntoComment(value + ' ');
    });

    $('.wvr-select-sample-cmt').on('click', function () {
        var value = $(this).attr('data-value');
        if (!value) {
            return;
        }
        insertIntoComment(value + ' ');
    });

    $('.wvr-clear-comment').on('click', function () {
        $('textarea#comment').val('').trigger('input').trigger('change');
    });

    if (params.auto_rating) {
        setTimeout(function () {
            $('p.stars').addClass('selected');
            $('a.star-5').addClass('active');
        }, 1000);
        $('select#rating option[value="5"]').attr('selected', 'selected');
    }

    if (params.first_comment) {
        $('textarea#comment').val(params.first_comment + ' ');
    }
});
