function openLogin(){document.getElementById('loginModal').style.display='flex'}
function closeLogin(){document.getElementById('loginModal').style.display='none'}
function doLogin(){document.getElementById('loginMsg').innerText='Welcome to BIJULI-BOY! Login Successful';}
function bookService(s){document.getElementById('services').value=s;document.getElementById('book').scrollIntoView({behavior:'smooth'});}
function submitForm(e){e.preventDefault();
  let n=document.getElementById('name').value;
  let p=document.getElementById('phone').value;
  let s=document.getElementById('services').value;
  let l=document.getElementById('location').value;
  let m=document.getElementById('msg').value;
  let text="New Booking - BIJULI-BOY%0AName: "+n+"%0APhone: "+p+"%0AService: "+s+"%0ALocation: "+l+"%0AMessage: "+m;
  document.getElementById('success').innerText='Shukriya '+n+'! WhatsApp khul raha hai...';
  window.open('https://wa.me/9779806975900?text='+text,'_blank');
}document.querySelectorAll('button, a').forEach(b=>{ if(b.innerText.trim()==='Book Now') b.style.display='none'; });
