/* skin zip_movie_krsds s*/
function MlangBBS_zip_movie_krsds_link(m, i, c){
	for (z=1; z<=c; z++ )
	{
		if(i==z){
			loading();
			jQuery("#Mlang_board_dooc_li_"+i).attr("class","Mlang_board_dooc_li_on"); 
			jQuery("#Mlang_board_dooc_id_"+i).show();
			jQuery("#Mlang_board_dooc_html_"+i).html("<iframe src='"+m+"' frameborder='0' allow='autoplay; encrypted-media' allowfullscreen></iframe>");
			var pos=jQuery("#Mlang_board_dooc_id_"+i).position().top-110;
			jQuery("html, body").animate({scrollTop:pos},'slow');
			loading("1");
		}else{
			jQuery("#Mlang_board_dooc_li_"+z).attr("class","Mlang_board_dooc_li_off"); 
			jQuery("#Mlang_board_dooc_html_"+z).html("");
			jQuery("#Mlang_board_dooc_id_"+z).hide();
		}
	}
}
/* skin zip_movie_krsds e*/

function boardcomment_m(bo_table, no, url, m){
	var bo_table, no, url, m;
	var w="320";  var h="250";
	formpagewindow("M [관리자]", w, h, url+"/pr/boardcomment_m.php?m="+m+"&bo_table="+bo_table+"&no="+no, "no")
}


function bbsSingo(x, tb, wr, url){
	var w="320";  var h="220";
	formpagewindow("<img src='/Mlang/img/icon_119.png' style='margin-right:5px; margin-bottom:5px; height:14px;'>신고하기", w, h, url+"/pr/bbsSingo.php?x="+x+"&bo_table="+tb+"&no="+wr, "no")
}

function bbsKeywordTags(tb, url){
	var w="320";  var h="220";
	formpagewindow("<img src='/Mlang/img/icon_tag_help.png' style='margin-right:5px; margin-bottom:5px; height:12px;'>태그요청", w, h, url+"/pr/bbsKeywordTags.php?bo_table="+tb, "no")
}

function bbsConchange(){
	var f=document.fsearch;
	loading();
	document.location.href =f.search_cate.value;
}


function bo_w_flie24Script(x){
	var fname="fwrite";
	var f=document[fname];
	var bbs_file_ViewTotalKey=f.bbs_file_ViewTotalKey.value;
	var bbs_file_ViewTotalKey_p=eval(f.bbs_file_ViewTotalKey.value)+1;
	var bbs_file_ViewTotalKey_m=eval(f.bbs_file_ViewTotalKey.value)-1;

	if(x=="2"){

		if(eval(f.bbs_file_View_s.value) >= eval(f.bbs_file_ViewTotalKey.value)){
			formalertwindow("320","170","더이상 삭제가 불가능 합니다.", "time_start_Submit_TextChixkFrr('bo_w_flie24_id','"+fname+"')"); return; 
		}else{
			jQuery("#bo_w_flie24_id_"+ f.bbs_file_ViewTotalKey.value).hide();
			f.bbs_file_ViewTotalKey.value=eval( f.bbs_file_ViewTotalKey.value)-1;
		}

	}else{

		if(bbs_file_ViewTotalKey_p > 10){
			formalertwindow("320","170","더이상 추가가 불가능 합니다.", "time_start_Submit_TextChixkFrr('bo_w_flie24_id','"+fname+"')"); return; 
		}else{
			jQuery("#bo_w_flie24_id_"+bbs_file_ViewTotalKey_p).show();
			f.bbs_file_ViewTotalKey.value=bbs_file_ViewTotalKey_p;
		}

	}
}


function bo_vc_w_minfo_content(fo, x){
	var fname=fo;
	var f=document[fname];
	var tr=f.w_minfo_content.value;
	var pm=100;
	if(x==2){
		var pm=eval(tr)-20;
		if(pm < 100){ formalertwindow("300","170","더 이상 축소할수 없습니다.", "time_start_Submit_TextChixkFrr('bo_vc_w','"+fname+"')"); return; }
	}else{
		var pm=eval(tr)+20;
		if(pm > 1000){ formalertwindow("300","170","더 이상 확대할수 없습니다.", "time_start_Submit_TextChixkFrr('bo_vc_w','"+fname+"')"); return; }
	}
	f.w_minfo_content.value=pm;

	jQuery("#wr_content").attr("style","height:"+pm+"px;"); 
}


function bo_vc_w_minfo_photo(fo){
	var fname=fo;
	var f=document[fname];
	var bo_table=f.bo_table.value;
	var wr_id=f.wr_id.value;
	if(f.comment_id.value){ var comment_id=f.comment_id.value; }
	var purl=f.purl.value;

	var mobile_control_w="600";  // 현 값 아래로는 모바일 적용
	var window_width=jQuery(window).width();
	if(window_width > mobile_control_w){ // PC
		var w="320";  var h="200"; 	
	}else{ 
		var w="320";  var h="200"; 	
	}

	formpagewindow("<img src='/Mlang/img/icon_photo_b.png' style='height:16px; margin-right:5px;'>사진 등록하기", w, h, purl+"/pr/bbs_fileupload.php?fo="+fo+"&bo_table="+bo_table+"&wr_id="+wr_id+"&comment_id="+comment_id, "no")
}

function bo_vc_w_minfo_emo(fo){
	var fname=fo;
	var f=document[fname];
	var bo_table=f.bo_table.value;
	var wr_id=f.wr_id.value;
	if(f.comment_id.value){ var comment_id=f.comment_id.value; }
	var purl=f.purl.value;

	var mobile_control_w="600";  // 현 값 아래로는 모바일 적용
	var window_width=jQuery(window).width();
	if(window_width > mobile_control_w){ // PC
		var w="600";  var h="600"; 	
	}else{ 
		var w="100%";  var h="100%"; 	
	}

	formpagewindow("<img src='/Mlang/img/icon_emo_b.png' style='height:16px; margin-right:5px;'>이모디콘", w, h, purl+"/pr/bbs_emo.php?fo="+fo+"&bo_table="+bo_table+"&wr_id="+wr_id+"&comment_id="+comment_id, "yes")
}

/* mlang_gallery_point view_comment_point_ex스킨 전용 */
function mlang_gallery_point_form(url, bo_table, no){
	var w="330";  var h="340";
	formpagewindow("<img src='/Mlang/img/icon_bbs_992.png' style='margin-right:5px; margin-bottom:5px; height:16px;'>교환 신청", w, h, url+"/pr/bbsPoint_ex.php?bo_table="+bo_table+"&no="+no, "no")
}