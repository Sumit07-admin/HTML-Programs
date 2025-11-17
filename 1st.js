<!DOCTYPE html>
<html>
    <head>
        <title>Java Switch Condition </title>
    </head>
    <body>
         <h1>Switch Example</h1>
         <p id="demo"></p>
            <script>
                let: day;
                let: date = new Date();
                switch(day) {
                    case 1:
                        document.write("Today is Monday");
                        break;
                    case 2:
                        document.write("Today is Tuesday");
                        break;
                    case 3:
                        document.write("Today is Wednesday");
                        break;
                    default:
                        document.write("Value is not 1, 2, or 3");
                }
                document.getElementById("demo").innerHTML ="today is " + day;
            </script>
    </body>
</html>