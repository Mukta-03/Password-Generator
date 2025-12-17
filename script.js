let upper = [...Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i))]
        let u = upper[Math.floor(Math.random() * upper.length)]
        let u2 = upper[Math.floor(Math.random() * upper.length)]
        let u3 = upper[Math.floor(Math.random() * upper.length)]
        let lower = [...Array.from({ length: 26 }, (_, i) => String.fromCharCode(97 + i))]
        let l = lower[Math.floor(Math.random() * lower.length)]
        let l2 = lower[Math.floor(Math.random() * lower.length)]
        let l3 = lower[Math.floor(Math.random() * lower.length)]
        let special = [...Array.from({ length: 15 }, (_, i) => String.fromCharCode(33 + i))]
        let s = special[Math.floor(Math.random() * special.length)]
        let s2 = special[Math.floor(Math.random() * special.length)]
        function getpass(){
            document.getElementById("pass").innerHTML = u + u2 + u3 + s + l + l2 + l3 + s2;
            document.getElementById("new").hidden=false;
            document.getElementById("copy").hidden=false;
        }
        function copy(){
            let text=document.getElementById("pass").innerText
            navigator.clipboard.writeText(text)
            alert("'"+text+"'  Copied to the clipboard")
        }