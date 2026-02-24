$(document).ready(function() {
// processing form sending
    $('.js-request-form').on('submit', function () {
        const SELF = $(this),
            USER_NAME = SELF.find('.js-user_name').val(),
            USER_PHONE = SELF.find('.js-user_phone').val(),
            USER_EMAIL = SELF.find('.js-user_email').val(),
            USER_DATE = SELF.find('.js-user_date').val(),
			FORMID = SELF.data('formid');


        // check name field
        if (SELF.find('.js-user_name').length > 0) {

            if (USER_NAME && (USER_NAME.trim()).length > 0) {
                SELF.find('.js-user_name').removeClass('invalid-field');
            } else {
                SELF.find('.js-user_name').addClass('invalid-field');
                return false;
            }

        }


        // check phone field
        if (SELF.find('.js-user_phone').length > 0) {

            if (USER_PHONE && (USER_PHONE.trim()).length > 0) {
                SELF.find('.js-user_phone').removeClass('invalid-field');
            } else {
                SELF.find('.js-user_phone').addClass('invalid-field');
                return false;
            }

        }


        // check email field
        if (SELF.find('.js-user_email').length > 0) {

            if (USER_EMAIL && (USER_EMAIL.trim()).length > 0) {
                SELF.find('.js-user_email').removeClass('invalid-field');
            } else {
                SELF.find('.js-user_email').addClass('invalid-field');
                return false;
            }

        }

        // check date field
        if (SELF.find('.js-user_date').length > 0) {

            if (USER_DATE && (USER_DATE.trim()).length > 0) {
                SELF.find('.js-user_date').removeClass('invalid-field');
            } else {
                SELF.find('.js-user_date').addClass('invalid-field');
                return false;
            }

        }

        $.ajax({
            url: 'contacts.php',
            type: 'post',
            data: {
                user_name: USER_NAME,
                user_phone: USER_PHONE,
                user_email: USER_EMAIL,
                user_date: USER_DATE,
				form_id: FORMID,
            },
            success: function (response) {
                // removing processing status
                //REVIEW_SUBMIT.removeClass('loading');

                if (response === 'ok') {
                    window.location.replace('/premion-html/popup-back.html');
                    // reset our form
                    SELF[0].reset();
                    SELF.find('.response-message').html('');
                } else {
                    SELF.append('<p class="text-center response-message">' + response + '</p>');
                }
            },
            error: function (response) {
                console.log(response);
            }
        });

        return false;
    });

});