<?php

function test_input($data)
{
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data);
    return $data;
}

$Err = '';

if (!empty($_POST))
{
    if ( empty($_POST["user_name"]) )  {
        //$Err = "Name is required<br/>";
        $clientName = '';
    }
    else {
        $name = test_input($_POST["user_name"]);
        // check if name only contains letters and whitespace
        if ( !preg_match("/[а-яА-ЯA-Za-z ]{3,50}/",$name) )  {
            $Err .= "Только буквы и пробел для имени<br/>";
        }
        else {  $clientName = $name; }
    }
    
    
    if ( empty($_POST["user_phone"]) )  {
        //$Err .= "Phone is required<br/>";
        $clientPhone = '';
    }
    else {
        $phone = test_input($_POST["user_phone"]);
        $clientPhone = $phone;
    }
    
    
    if ( empty($_POST["user_email"]) )  {
        //$Err .= "Email is required<br/>";
        $clientEmail = '';
    }
    else {
        $email = test_input($_POST["user_email"]);
        // check if e-mail address syntax is valid
        if ( !preg_match("/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,3}$/",$email) )  {
            $Err .= "Неверный формат email<br/>";
        }
        else { $clientEmail = $email;  }
    }

    if ( empty($_POST["user_date"]) )  {
        //$Err .= "Email is required<br/>";
        $clientDate = '';
    }
    else {
        $date = test_input($_POST["user_date"]);
        // check if e-mail address syntax is valid
        if (!$date)  {
            $Err .= "Неверный формат даты<br/>";
        }
        else { $clientDate = $date;  }
    }
    
    
    if ( empty($_POST["property_name"]) ) {
        $comment = "";
    }
    else  {
        $comment = test_input($_POST["property_name"]);
    }
    
    //if ( empty($clientName) or empty($clientEmail) or empty($comment) ) {  }
    if ($Err) { echo $Err; }
    else {
    
        $mess = '<p>Форма - '.$_POST["form_id"].'</p><p>Имя - '.$clientName.'</p><p>'.'Телефон - '.$clientPhone.'</p>';
        if ($clientDate) {
            $mess .= '<p>Дата - '.$clientDate.'</p>';
        }
        
        $to = 'gelios813@gmail.com, iwebmaxpro@gmail.com';
//        $to = 'slevko88@gmail.com';

        $tt = mail($to, 'Message from client Premion', $mess,
            "Content-type: text/html; charset=UTF-8\r\n".
            "From: Premion\r\n"
            ."X-Mailer: PHP/" . phpversion()
        );
        
        if ( $tt ) {
            echo 'ok';
        } else {
            echo "Возникла ошибка при отправке письма";
        }
    }
}
?>