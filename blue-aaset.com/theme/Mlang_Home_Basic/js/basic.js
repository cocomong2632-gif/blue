

jQuery(document).ready(function(){  
	html_title_fade("#Mlangpage_title_go", 5000);
	html_title_fade("#html_title", 1000);
	html_title_fade("#html_content", 2000);
 });

/* 페이지 내용 로딩 */
function html_title_fade(id, time){
	if(!time){ var time="1000"; }
	jQuery(id).hide(); jQuery(id).fadeIn(time);   
}
function html_title_loding(id, time){
	if(!time){ var time="10"; }
	jQuery(id).hide();
	setTimeout(function() {
		jQuery(id).slideDown("slow").show(); 
	}, time);
}


/* 로그인 해주세요 */
function LoginMsg(){
	formalertwindow("320","190","회원 로그인을 먼저 해주세요", "link('/?pa=member&pb=loginform')");
	return;
}


/* 점프 */
function MlangTimeJump(){
	var fname="MlangPageBasic_FormInfo";
	var f=document[fname];
	var prurl=f.prurl.value;
	loading();
	f.pr.value="jump";
	f.method ="post";
	f.target ="Tcal";
	f.action =prurl+"/pr/partner_jump.php";
	f.submit(); 
	loading("1");
	return true;
}
