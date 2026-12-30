import { babyFrame, BABY_PAW_WIDTH } from './coach-baby-art.js';
import { drawCoachGlasses, COACH_GLASSES_SVG } from './coach-accessories.js';
import { drawCoachEyes, drawCoachMouth } from './coach-eye-renderer.js';
import { coachFaceSvg } from './coach-face-art.js';
import { coachGarmentSvg, drawCoachGarment } from './coach-garment-art.js';
import { paintMeowlWing, paintStandingBreast } from './coach-meowl-wings.js';

// One palette for the entire coach. Wing tips and flank markings use the
// face stripes, and the wing spots use the same ivory as the muzzle and bib.
const ink='#402d26';
const tabby={ink, white:'#fff0d9', shadow:'#dfbd91', pink:'#d98f7b'};
const coats={
  meowl:{...tabby, coat:'#ab8963', light:'#d6b68b', bar:'#70432b', stripe:'#503728', flight:'#806045',
    ear:'#b3936b', innerEar:'#b08168', tuft:'#edc182'},
  baby:{...tabby, coat:'#d79b60', light:'#f6d19b', bar:'#86502f', flight:'#ad7146'},
  owl:{...tabby, coat:'#ab8865', light:'#dfbb86', bar:'#5f4333', flight:'#846245'},
  paws:{...tabby, coat:'#bb7541', light:'#f0af65', bar:'#673925', flight:'#905132'},
  mellow:{...tabby, coat:'#c09478', light:'#edc2a0', bar:'#774f44', flight:'#9d705e'},
  scout:{...tabby, coat:'#a78555', light:'#d7b579', bar:'#57402c', flight:'#7d603d'},
  evil:{ink:'#241e2b', white:'#e8e1ee', shadow:'#b3a5bd', pink:'#b47078',
    coat:'#716780', light:'#9d96b2', bar:'#39314b', flight:'#534962'},
};

function ear(g,id,p,side) {
  const {ink,coat,light,bar,pink,white,ear=coat,innerEar=pink,tuft=light}=coats[id];
  const right=side==='right';
  g.begin(right?762:488,264,p[side+'Ear']||0,right ? .94 : -.94,id==='baby' ? .69 : .94);
  g.path('M-93 -24 Q-58 -94 35 -154 Q63 -172 69 -134 Q80 -40 45 44Z',ear,ink,10);
  g.path('M-65 -27 Q-35 -83 43 -138 Q62 -88 39 -7 L41 -21 L25 21Z',innerEar,bar,5);
  g.path('M-30 -46 Q-16 -71 28 -90 L14 -73 L47 -78 L25 -60 L43 -57 L18 -45 L26 -40 L7 -23 L9 -13Z',tuft);
  g.path('M-29 -11 Q-19 -45 9 -58 L2 -42 L23 -44 L8 -31 L28 -31 L4 -5Z',white);
  g.path('M33 -153 Q51 -159 55 -141 L35 -145 L41 -149 L13 -135Z',tuft);
  g.end();
}

function headwear(g,id) {
  const {path}=g;
  switch(id) {
    case 'paws':
      path('M495 181 Q501 143 555 123 L628 91 L706 120 Q765 140 765 179 L725 228 L533 225Z','#344765',ink,11);
      path('M513 166 Q575 111 713 139 L683 139 L633 113 L585 137Z','#587398');
      path('M523 185 Q626 161 739 184 L731 217 L527 213Z','#efb759',ink,8);
      path('M525 211 Q626 192 731 214 Q716 247 666 239 Q600 228 559 237 Q535 233 525 211Z','#243148',ink,9);
      path('M626 123 L633 142 L655 143 L638 155 L644 175 L626 164 L609 175 L614 155 L597 143 L619 142Z','#ffdc85',ink,5);
      break;
    case 'mellow':
      path('M517 212 C482 170 526 123 576 107 Q650 74 728 112 Q788 140 738 211Z','#9b7bb1',ink,11);
      path('M512 174 Q523 123 606 110 Q563 123 541 168Z','#cdb0d8');
      path('M596 100 Q586 78 611 74 Q633 73 628 94Z','#735477',ink,8);
      path('M530 184 Q622 161 735 187 L727 223 Q614 202 533 225Z','#75577e',ink,10);
      path('M688 124 Q649 153 692 175 Q661 173 655 155 Q653 128 688 124Z','#ffe4a2',ink,4);
      break;
    case 'scout':
      path('M520 207 Q522 105 621 102 Q710 89 744 182 L727 223Z','#718e58',ink,11);
      path('M548 164 Q579 110 646 116 Q599 129 596 155Z','#a6b576');
      path('M675 116 Q707 155 703 193 M522 179 Q622 158 742 178',null,'#42543c',6);
      path('M523 196 C552 181 699 179 746 201 Q787 222 747 234 L613 220 Q552 218 523 209Z','#4e6b43',ink,10);
      path('M626 118 L653 150 L627 183 L600 151Z','#efbe68',ink,6);
      path('M627 133 L636 158 L627 153 L616 161Z',ink);
      break;
    case 'evil':
      for (const sign of [-1,1]) {
        g.begin(625,224,0,sign,1);
        path('M42 -3 Q84 -58 62 -132 C113 -105 121 -36 92 9 Q66 15 42 -3Z','#c15b50','#241e2b',10);
        path('M53 -7 Q88 -56 74 -105 Q105 -50 70 4Z','#ffac6c');
        path('M67 -30 L100 -20 M78 -59 L104 -49',null,'#6b3542',6);
        g.end();
      }
      break;
  }
}

function head(g,id,p) {
  const {path,begin,end}=g;
  const {ink,white,light,coat,bar,shadow,pink,stripe=bar}=coats[id];
  const baby=id==='baby';
  begin(626,535+(p.headNod||0),p.headTilt||0);
  begin(-626,-535);
  ear(g,id,p,'left'); ear(g,id,p,'right');
  const openChin=id==='meowl'||baby;
  const sides=baby
    ? 'M477 501 C430 471 414 411 426 353 Q434 206 610 204 Q793 204 821 356 C836 413 821 471 770 502'
    : 'M475 500 C412 453 403 377 443 294 C461 240 519 199 603 202 Q662 205 712 219 Q776 233 801 303 C843 380 833 458 766 503';
  const skull=sides+' Q711 540 621 536 Q525 534 475 500Z';
  // A cream base prevents a dark antialiasing seam where head meets chest.
  path(skull,openChin?white:coat);
  g.clip(skull);
  if(openChin) path('M390 178 H856 V404 H390Z',coat);
  // Meowl's pale blaze reaches the hairline, then widens around both eyes.
  path('M404 370 Q458 263 488 261 L478 272 Q516 232 555 235 L549 242 L593 227 L615 244 L661 234 L654 241 Q715 239 769 285 L757 268 Q800 295 842 386 L833 495 L779 478 L752 504 L492 506 L453 491 L401 488Z',light);
  path('M446 510 Q467 494 465 478 L454 481 Q495 455 496 409 L486 414 L510 387 Q473 381 480 338 Q498 301 548 318 Q576 289 586 249 L589 258 L611 208 Q619 246 631 266 L634 258 Q643 300 662 316 Q701 289 741 326 Q774 368 738 388 L749 386 L731 399 Q755 416 761 461 L771 450 L766 510 L747 550 L450 554Z',white);
  path('M506 221 Q528 235 539 235 L535 218 Q551 228 558 219 L569 229 L580 210 Q582 231 597 214 L598 199 L563 196Z M622 196 L634 228 L645 215 Q654 232 667 236 L674 222 L704 237 L702 203Z',bar);
  path('M551 244 Q534 258 536 283 Q536 295 547 292 Q553 264 551 244Z M570 233 Q567 260 586 274 Q585 245 570 233Z M645 238 Q634 244 635 272 Q650 263 645 238Z M667 246 Q655 267 666 288 Q670 298 679 293 Q687 266 667 246Z',stripe);
  path('M404 402 Q453 333 477 337 Q463 357 455 360 L465 357 Q432 394 410 402Z M443 379 Q467 394 485 395 Q476 410 447 402Z M750 339 Q783 336 842 407 L810 391 L813 398 Q791 378 784 364 L789 376Z M752 399 Q780 397 791 382 Q785 411 752 404Z',stripe);
  path('M420 431 Q454 411 491 417 Q465 422 425 445Z M426 460 Q461 434 489 435 L436 471Z M445 477 Q472 457 491 456 L454 486Z M813 448 Q785 422 746 420 Q781 418 831 435Z M811 470 L744 438 Q792 444 818 457Z M789 488 L742 455 Q780 465 800 477Z',bar);
  path('M432 447 Q460 474 483 476 L476 481 L496 496 L476 503Z M759 482 L758 489 L745 504 Q778 494 801 460Z',shadow);
  end();
  path(openChin?sides:skull,null,ink,10);
  headwear(g,id);
  const eyes={coachId:id};
  g.layer(ctx=>{
    drawCoachEyes(ctx,eyes,p.blink,p.lookX,p.lookY);
    drawCoachMouth(ctx,eyes,p.mouth);
    if(id==='owl') drawCoachGlasses(ctx,p.glasses);
  },()=>coachFaceSvg(id)+(id==='owl'?COACH_GLASSES_SVG:''));
  begin(605,431,0,baby?.78:1,baby?.8:1);
  path('M-25 -19 Q-25 -25 1 -25 Q25 -25 25 -19 Q21 -11 0 3 Q-21 -10 -25 -19Z',id==='evil'?pink:'#dfaa91');
  path('M-25 -20 Q-19 -20 -12 -13 L-8 -6 Q-1 0 0 0 Q7 -4 10 -10 Q17 -18 25 -19 Q22 -9 3 3 Q0 6 -4 3 Q-24 -10 -25 -20Z',ink);
  end();
  for(const sign of [-1,1]) {
    begin(605,431,0,sign*(baby?.86:1),baby?.86:1);
    path('M63 -4 Q132 -19 219 -8 M72 4 Q156 6 226 37 M73 13 Q143 31 193 70',null,white,2.8);
    end();
  }
  end();end();
}

function foot(g,id,p,side) {
  const {ink,shadow,white}=coats[id], right=side==='right';
  if(id==='meowl') {
    // One paw sits just ahead of the other, with the toes turned out.
    const step=p[side+'Step']||0;
    const turn=right?-.018:.05;
    // Cancel the horizontal weight shift at the paw in contact with the
    // ground. A lifted paw can swing a little before its toes touch down.
    const lift=Math.max(0,Math.min(1,step/18));
    const swing=lift*lift*(3-2*lift);
    const plant=(p.bodyX||0)*(1-swing);
    g.begin((right?648:564)-plant,(right?1074:1066)-step,turn+(p[side+'Foot']||0),right?.9:-.9,1);
    g.path('M-41 -96 Q-51 -9 -42 42 C-52 66 -51 96 -15 94 Q-1 101 20 95 Q40 100 50 88 C68 74 58 51 44 34 Q50 -12 74 -97Z',white,ink,9);
    g.path('M-39 -27 Q-46 25 -39 53 Q-35 21 -19 4 L-26 6 L-12 -22Z M49 -23 Q43 20 37 31 L33 12 L37 15 L29 -11Z',shadow);
    g.path('M-17 94 Q-24 82 -14 69 M18 95 Q26 80 15 68 M49 88 Q53 75 39 65',null,ink,4);
    g.end();
    return;
  }
  // Keep the kitten's paw size independent of the torso.
  const toeWidth=id==='baby' ? BABY_PAW_WIDTH : 1;
  g.begin(right?675:578,(right?1086:1081)-(p[side+'Step']||0),(right?-.02:.055)+(p[side+'Foot']||0),right?toeWidth:-toeWidth,id==='baby'?1.52:1);
  g.path('M-44 -78 Q-52 -14 -39 35 C-50 61 -46 83 -15 82 Q1 88 22 82 Q45 87 59 72 Q77 49 43 28 Q47 -20 60 -78Z',white,ink,10);
  g.path('M-41 -21 Q-44 3 -37 35 Q-35 20 -18 9 L-25 9 L-15 -13Z M45 -8 Q42 14 39 25 L32 13 L36 15 L28 -9Z',shadow);
  g.path('M-13 80 Q-22 64 -10 53 M20 78 Q30 61 17 52',null,ink,5.5);
  g.end();
}

// A small lean around the hips transfers weight as a paw comes up.
// All upper parts share the pivot, leaving the feet planted.
function beginStance(g,p) {
  const step=(p.leftStep||0)-(p.rightStep||0);
  const reach=(p.rightWing||0)-(p.leftWing||0);
  const lean=step*.0013+reach*.024+(p.headTilt||0)*.16;
  g.begin(626,1030,lean);
  g.begin(-626,-1030);
}

function standingBody(g,p) {
  const {ink,white,shadow,light,coat,stripe}=coats.meowl;
  const {path,clip,end,begin}=g;
  // The folded tail runs behind the near flank almost to the perch.
  begin(733,904,.063*((p.leftWing||0)-(p.rightWing||0))+.002*((p.leftStep||0)-(p.rightStep||0)));
  path('M-113 -78 Q24 -158 96 -117 Q114 35 78 173 L75 159 Q71 200 43 202 L29 249 Q6 269 -36 248 L-105 142Z',coat,ink,9);
  path('M81 -51 Q99 37 69 166 L69 139 L48 193 Q78 88 66 0Z',light);
  path('M-55 -8 L53 -8 Q59 87 32 237 L30 220 L21 252 L-25 249 L-77 135Z',stripe);
  path('M-31 25 Q6 109 5 226 Q-12 117 -53 69Z M13 13 Q40 105 17 230 Q22 116 3 54Z',coat);
  path('M69 -10 Q65 119 50 172 Q58 97 55 67 L34 127 L18 84Z',stripe);
  path('M53 14 Q58 108 39 158 L44 110 L31 127Z M-16 -1 Q5 69 2 131 L-11 57Z',light);
  end();
  foot(g,'meowl',p,'right'); foot(g,'meowl',p,'left');
  beginStance(g,p);
  const sides='M519 1070 Q482 965 447 898 C419 810 420 698 441 593 Q464 501 479 457 Q607 411 750 450 C810 541 848 781 791 929 Q732 986 708 1020 L710 1005 Q696 1026 690 1077';
  const outline=sides+' Q641 1100 606 1082 Q564 1091 519 1070Z';
  path(outline,white);
  clip(outline);
  path('M392 400 H873 V985 L692 1059 L602 962 L505 1063 L387 980Z',coat);
  path('M466 467 Q608 430 744 468 C838 601 848 818 697 1048 L500 1034 Q446 958 430 779 Q430 587 466 467Z',light);
  // Side markings continue beneath the articulated wings.
  for(const side of [-1,1]){
    begin(628,0,0,side*.92,1);
    path('M189 607 Q198 644 179 690 L176 676 L158 707 Q168 646 189 607Z M188 697 Q193 730 167 770 L163 755 L147 774 Q160 725 188 697Z M187 779 Q184 831 156 859 L157 834 L137 847 Q162 791 187 779Z M158 867 Q148 914 120 942 L129 891Z',stripe);
    end();
  }
  path('M479 462 Q610 504 732 453 Q820 589 786 743 L799 716 Q798 828 732 941 L739 928 Q724 1004 685 1032 L679 1006 Q654 1051 615 1045 L604 1024 L592 1044 Q540 1029 527 990 L520 1009 Q468 941 454 876 L452 890 Q429 801 441 742 L433 758 Q422 643 479 462Z',shadow);
  path('M438 641 Q456 654 464 703 Q451 691 442 676Z M436 714 Q451 724 460 754 Q446 748 438 728Z M444 787 Q467 803 468 843 Q454 834 444 787Z',stripe);
  path('M481 453 Q612 492 714 455 Q755 527 746 643 L753 624 Q760 661 739 706 L749 692 Q736 792 714 850 L726 835 Q715 908 692 944 L696 925 Q659 993 612 1001 L626 989 Q579 1000 537 974 L547 995 Q488 929 478 862 L472 876 Q455 816 467 755 L456 768 Q447 697 466 628 L455 638 Q457 531 481 453Z',white);
  // One continuous layer of down overlaps both thighs.
  path('M473 875 Q560 922 719 878 L698 958 L687 941 Q676 991 654 1008 L666 986 Q620 1027 550 1003 L564 1013 Q512 1001 490 955 L493 967Z',white);
  path('M498 947 Q563 984 673 952 L671 966 L708 937 L693 1045 L686 1029 L684 1085 H518 L494 1024 L507 1031Z',white);
  end();
  path(sides+' M606 1097 Q609 1080 599 1054',null,ink,9);
  path('M524 955 Q541 970 562 972 Q536 978 524 955Z M630 964 Q668 946 671 918 Q677 945 630 964Z',shadow);
  end();end();
}

// Complete body from nape to hocks. The pale breast is fully backed by
// contour feathers. Outfits cover this volume, including both flanks.
function body(g,id,p) {
  if (id==='meowl') return standingBody(g,p);
  const {ink,light,coat,white,shadow,bar,stripe=bar}=coats[id], {path,begin,end}=g;
  foot(g,id,p,'left'); foot(g,id,p,'right');
  // The breast comes down over the hocks. Only the outer contours are
  // inked, so the pale down blends into the moving paws at the bottom.
  const sides=id==='baby'
    ? 'M525 1082 C427 1006 396 854 421 675 Q430 525 479 443 Q625 403 772 448 C822 516 835 603 840 722 Q865 979 733 1083'
    : 'M524 1073 C456 998 404 892 427 687 Q440 510 503 443 Q625 403 751 448 C808 513 826 614 830 712 C845 890 796 1010 732 1076';
  const outline=sides+' Q694 1092 663 1094 L667 1086 Q650 1096 628 1081 Q607 1095 590 1089 L596 1097 Q555 1098 524 1073Z';
  path(outline,coat);
  g.clip(outline);
  path('M525 463 Q603 512 745 453 Q822 589 792 722 L797 712 Q827 902 725 1059 L666 1117 L555 1086 Q449 915 450 771 L461 790 Q436 606 525 463Z',light);
  path('M516 480 Q621 454 748 493 Q793 567 766 730 L779 706 Q805 852 738 972 L736 945 Q701 1059 676 1072 L702 1073 L633 1114 Q580 1105 531 1067 L549 1068 Q492 977 480 894 L498 913 Q465 810 477 691 L486 712 Q472 594 516 480Z',shadow);
  path('M534 489 Q626 528 727 490 L773 584 L750 571 Q790 629 764 770 L780 750 Q793 878 737 981 L734 960 Q717 1024 688 1046 L707 1038 Q682 1063 643 1065 L650 1059 Q589 1069 547 1036 L557 1052 Q525 1028 514 968 L508 984 Q467 884 483 742 L497 760 Q467 632 504 578 L476 592Z',white);
  if (id!=='baby') path('M484 495 Q611 557 766 488 L782 526 Q747 574 663 580 L681 573 Q590 592 517 554 L535 569 L477 530Z',shadow);
  for(const sign of [-1,1]) {
    begin(627,0,0,sign,1);
    path('M166 637 Q200 687 195 737 L165 690 L172 693Z M171 728 Q199 776 187 829 Q184 785 163 769 L175 773Z M173 798 L189 815 Q185 844 166 860 L176 828Z M153 872 L175 894 Q160 983 123 1012 Q157 950 153 872Z M121 976 L124 1019 L95 1043Z',stripe);
    path('M32 621 Q62 644 83 615 Q72 656 32 621Z M85 704 Q109 718 116 683 Q123 736 85 704Z M16 803 Q42 816 56 789 Q53 838 16 803Z M66 910 Q82 921 96 894 Q87 931 66 910Z',shadow);
    end();
  }
  path('M593 709 Q625 734 655 700 Q637 748 593 709Z M547 837 Q567 850 579 835 Q566 862 547 837Z M683 855 Q703 867 720 838 Q711 880 683 855Z M607 974 Q623 988 646 963 Q630 995 607 974Z',shadow);
  g.layer(ctx=>drawCoachGarment(ctx,id),()=>coachGarmentSvg(id));
  end();
  path(sides,null,ink,10);
  path('M510 1012 Q525 1039 549 1047 L544 1037 Q592 1065 644 1040 L635 1053 Q707 1042 747 1009 L717 1060 L723 1054 L708 1103 L697 1095 L680 1104 Q651 1100 630 1080 L625 1084 Q607 1100 556 1098 L547 1089 L541 1096 L528 1046 L530 1060Z',white);
  path('M626 1094 Q627 1084 621 1067',null,ink,8);
  path('M553 1011 Q580 1025 597 1013 Q581 1032 553 1011Z M639 1027 Q676 1022 689 1003 Q682 1027 639 1027Z',shadow);
}

// All coordinates are in the same viewBox as the animation and prop solver.
// Baby has separately proportioned joints, with no stretching between frames.
export function paintMeowlPart(g,id,layer,p) {
  const side=layer.startsWith('left')?'left':'right';
  const infant=id==='baby';
  const standing=id==='meowl' && layer!=='body' && !layer.endsWith('Foot');
  if(standing) beginStance(g,p);
  if(id==='meowl' && layer==='head') {
    // The head sits over the breast, slightly forward of the hips.
    g.begin(599,529,.012,.97,.97);
    g.begin(-626,-535);
  }
  if(infant) {
    const [x,y,tx,ty,sx,sy]=babyFrame(layer,side);
    g.begin(tx,ty,0,sx,sy);g.begin(-x,-y);
  }
  if(layer.endsWith('Wing') || layer.endsWith('Grip')) paintMeowlWing(g,coats[id],p,side,layer.endsWith('Grip'),id==='meowl');
  else if(layer==='breast' && id==='meowl') paintStandingBreast(g,coats.meowl,p);
  else if(layer==='head') head(g,id,p);
  else if(layer==='body') body(g,id,p);
  else if(layer.endsWith('Ear')) ear(g,id,p,side);
  else if(layer.endsWith('Foot')) foot(g,id,p,side);
  if(id==='meowl' && layer==='head') {g.end();g.end();}
  if(standing) {g.end();g.end();}
  if(infant) {g.end();g.end();}
}
