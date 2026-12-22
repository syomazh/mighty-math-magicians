import fs from 'node:fs/promises';
import {Presentation,PresentationFile} from '@oai/artifact-tool';
const p=Presentation.create({slideSize:{width:1280,height:720}});
var ink='#16212A',paper='#FAF8F3',red='#C83B16',blue='#235D87',green='#11796D',gray='#566574',grid='#CFD4D3',ser='Georgia',sans='Calibri',math='Cambria Math';
var kit=(p)=>{
let s;
function box(x,y,w,h,t,size=27,c=ink,b=false,f=sans,a='left'){
let q=s.shapes.add({name:t.slice(0,58),geometry:'textbox',position:{left:x,top:y,width:w,height:h},fill:'none',line:{fill:'none',width:0}});q.text=t;q.text.style={typeface:f,fontSize:size,bold:b,color:c,alignment:a,verticalAlignment:'middle',autoFit:'none',wrap:'none',insets:{left:0,top:0,right:0,bottom:0}};return q}
function shape(g,x,y,w,h,c,stroke='none',sw=0,rot=0){return s.shapes.add({name:g==='ellipse'?'Vertex':'Diagram',geometry:g,position:{left:x,top:y,width:w,height:h,rotation:rot},fill:c,line:{fill:stroke,width:sw,style:'solid'}})}
function edge(x,y,u,v,c=ink,d=3){let len=Math.hypot(v-y,u-x);shape('rect',(x+u-len)/2,(y+v-d)/2,len,d,c,'none',0,Math.atan2(v-y,u-x)*180/Math.PI)}
function dot(x,y,c=ink,r=7){shape('ellipse',x-r,y-r,2*r,2*r,c)}
function label(x,y,w,t,z=25,c=ink,f=math,b=false){return box(x,y,w,z*1.55,t,z,c,b,f,'center')}
function tree(T,x,y,w,h,colors=[]){let i=0,depth=t=>t?1+Math.max(...t.map(depth)):0;let gap=h/(depth(T)||1);function build(t,d,clr){if(!t)return {x:i++,d,clr};let kids=t.map((v,j)=>build(v,d+1,d===0?colors[j]||clr:clr));return {x:(kids[0].x+kids.at(-1).x)/2,kids,d,clr}}let root=build(T,0,ink);function draw(a){let X=x+w*a.x/Math.max(i-1,1),Y=y+gap*a.d;if(a.kids){for(let k of a.kids)edge(X,Y,x+w*k.x/(i-1),Y+gap,k.clr,3);a.kids.forEach(draw);dot(X,Y,a.clr,7)}else shape('rect',X-6,Y-6,12,12,paper,a.clr,2.4)}draw(root)}
function path(word,x,y,k,colors=[],shade=true,added=null){
let n=word.split('E').length-1,m=word.length-n;
let X=0,Y=m;
for(let step of word){
 if(step==='S'){Y--;continue}
 if(shade&&Y>0)shape('rect',x+X*k,y-Y*k,k,Y*k,'#B9DBD9');
 X++;
}
if(added)shape('rect',x+added[0]*k,y-added[1]*k,k,k,'#F3B48C');
for(let i=0;i<=n;i++)edge(x+i*k,y,x+i*k,y-m*k,grid,1.5);
for(let i=0;i<=m;i++)edge(x,y-i*k,x+n*k,y-i*k,grid,1.5);
edge(x,y-m*k,x+n*k,y,gray,2.3);X=x;Y=y-m*k;
[...word].forEach((a,i)=>{let U=X+(a==='E'?k:0),V=Y+(a==='S'?k:0);edge(X,Y,U,V,colors[i]||blue,6);dot(X,Y,colors[i]||blue,3);X=U;Y=V});dot(X,Y,colors.at(-1)||blue,4);}
function page(topic,title,notes){s=p.slides.add({width:1280,height:720});s.background.fill=paper;let n=p.slides.items.length;box(77,46,1120,32,topic,18,red,true);if(title)box(75,86,1140,70,title,47,ink,true,ser);box(78,653,900,32,'Mighty Math Magicians   ·   Caltech Mathathon 2026',17,gray);box(1110,653,100,32,String(n)+' / 25',17,gray,false,sans,'right');s.speakerNotes.text=notes;return s}
return {page,box,tree,path,edge,dot,label,shape}}

var L=null,B=[L,L],T=[B,B],C=[B,L],D=[L,B],src='Richard P. Stanley, Catalan Numbers (Cambridge University Press, 2015).',rat='M. T. L. Bizley (1954), Journal of the Institute of Actuaries 80, 55–62. https://bergeron.math.uqam.ca/wp-content/uploads/2014/09/Bizley.pdf',fuss='J.-C. Aval, Multivariate Fuss–Catalan numbers. https://arxiv.org/abs/0711.0906';
const {page,box,tree,path,edge,dot,label,shape}=kit(p);
const title=(x,y,w,t)=>box(x,y,w,55,t,34,ink,true,ser);
const body=(x,y,w,t,h=85,z=28)=>box(x,y,w,h,t,z,gray);
const note=(x,y,w,t,c=gray)=>label(x,y,w,t,23,c,sans);
const eq=(x,y,w,t,z=35,c=ink)=>label(x,y,w,t,z,c);
const intro=(t)=>body(78,159,1140,t,50);
function poly(x,y,r,n,diags,base=false){
let a=Array.from({length:n},(_,i)=>[x+r*Math.cos((.5+1/n+2*i/n)*Math.PI),y+r*Math.sin((.5+1/n+2*i/n)*Math.PI)]);
a.forEach((v,i)=>edge(...v,...a[(i+1)%n],base&&i===n-1?red:ink,base&&i===n-1?6:3));
diags.forEach(([i,j])=>edge(...a[i],...a[j],blue,3.6));a.forEach(v=>dot(...v,ink,5));return a}
function arcs(x,y,k,pairs,n=4){
for(let [a,b,c] of pairs){let r=(b-a)*k/2,cx=x+(a-1)*k+r;let v=[cx-r,y];for(let j=1;j<=36;j++){let t=Math.PI*j/36,u=[cx-r*Math.cos(t),y-.76*r*Math.sin(t)];edge(...v,...u,c,3.6);v=u}}
for(let i=0;i<n;i++){dot(x+i*k,y,ink,6);eq(x+i*k-25,y+10,50,''+(i+1),23)}}
function frac(x,y,w,a,b,z=31){eq(x,y,w,a,z);edge(x,y+z*1.55,x+w,y+z*1.55,ink,2);eq(x,y+z*1.57,w,b,z)}
function choose(x,y,w,a,b,z=30){eq(x,y+3,w,a,z);eq(x,y+z+4,w,b,z);eq(x-14,y-11,31,'(',z*1.9);eq(x+w-17,y-11,31,')',z*1.9)}
function product(x,y,a,b,c,d,w=140,q=96){frac(x,y,w,a,b);choose(x+w+22,y+5,q,c,d)}
const bc='https://arxiv.org/abs/0711.0906';
page('CALTECH MATHATHON 2026   ·   PROBLEM 137','','The two pictures encode the same object. Both children of the root have one internal node. The path first returns at (2,1).\n'+src);
box(76,166,730,108,'Catalan numbers',74,ink,true,ser);
box(78,285,725,120,'Binary trees, Dyck paths and\ntheir generalizations',42,ink,false,ser);
box(80,515,650,56,'Mighty Math Magicians',30,ink,true,ser);
tree(T,827,120,252,151,[blue,green]);path('SSEESE',854,562,66,[red,blue,blue,red,green,green]);

page('CATALAN NUMBERS','The two subtrees at the root','A planar full binary tree has a distinguished left and right child at each internal vertex. Either subtree can be just a leaf. Grafting the two ordered subtrees onto a new root is inverse to the cut.\n'+src);
intro('Cₙ counts planar binary trees with n internal nodes. Every internal node has two ordered children.');
tree([C,D],125,249,405,252,[blue,green]);
note(60,521,266,'2 internal nodes',blue);note(333,521,266,'2 internal nodes',green);
title(635,222,550,'One root leaves n − 1 nodes');
body(636,289,578,'If the left subtree has i internal nodes,\nthe right one has n − 1 − i.',88);
body(636,401,560,'Choose the two subtrees independently.\nA single leaf gives C₀ = 1.',86);
eq(554,550,617,'Cₙ = C₀ Cₙ₋₁ + ⋯ + Cₙ₋₁ C₀',32);
page('CATALAN NUMBERS','The first return of a Dyck path','The initial S and the first returning E enclose a smaller Dyck path P on x+y ≤ n−1. The remaining path Q begins at the return point. Translate each piece to its own square. Their sizes are i and n−1−i.\n'+src);
intro('Go from (0, n) to (n, 0) by south (S) and east (E) steps. Stay below or on x + y = n.');
path('SSSEEESESE',141,560,65,[red,blue,blue,blue,blue,red,green,green,green,green]);dot(336,430,red,8);
box(312,296,260,43,'First return (3, 2)',24,red,true);edge(372,342,338,422,red,2);for(let i=0;i<10;i++){let d=4+12.6*i;edge(141+d,300+d,148+d,307+d,blue,2.8)}
['S','P','E','Q'].forEach((v,i)=>eq(682+88*i,225,74,v,45,[red,blue,red,green][i]));
body(586,314,630,'The first S and the first return step E enclose P.\nThe rest of the path is Q.',88);
body(586,428,635,'The dashed line x + y = 4 bounds P.\nHere P = SSEE and Q = SESE.',88);
note(84,581,438,'The empty path gives C₀ = 1.');
eq(554,550,617,'Cₙ = C₀ Cₙ₋₁ + ⋯ + Cₙ₋₁ C₀',32);
page('CATALAN NUMBERS','Five trees and five paths','Read a leaf as the empty word. At every internal node write S, encode the left subtree, write E, then encode the right subtree. The unique first return reverses the procedure. The five pairs are grouped by left-subtree size.\n'+src);
intro('Group the pairs by i, the number of internal nodes in the left subtree or south steps in P.');
let pairs=[[[L,D],'SESESE'],[[L,C],'SESSEE'],[T,'SSEESE'],[[D,L],'SSESEE'],[[C,L],'SSSEEE']];
pairs.forEach(([t,w],i)=>{
let x=[185,380,640,900,1095][i];
tree(t,x-46,225,92,100,[blue,green]);
let h=0,a=0;
for(let u of w){a++;h+=u==='S'?1:-1;if(!h)break}
path(w,x-42,437,28,[...w].map((u,j)=>j===0||j===a-1?red:j<a?blue:green));
eq(x-89,444,178,w,22)});
[282.5,640,997.5].forEach((x,i)=>{note(x-80,539,160,'i = '+i,blue)});
eq(42,590,1196,'C₃ = 2 + 1 + 2 = 5',32);
page('GENERATING FUNCTIONS','The recurrence becomes a quadratic','The coefficient of xⁿ in xC(x)² is the sum over i + j = n − 1. The plus sign in the quadratic formula would give a pole at zero. With the minus sign the numerator starts with 2x.\n'+src);
box(78,156,1120,42,'The generating function records the Catalan numbers as coefficients.',26,gray);
box(78,267,1120,42,'The recurrence gives exactly the coefficient of xⁿ in x C(x)² for n ≥ 1.',26,gray);
box(78,405,1120,42,'Since C₀ = 1, matching coefficients gives a quadratic equation.',26,gray);
box(78,525,688,99,'The quadratic formula gives two roots.\nOnly the minus sign gives C(0) = 1.',27,gray);
page('GENERATING FUNCTIONS','The generalized binomial theorem','Differentiate (1+t) to the power α repeatedly at t=0. The empty product for j=0 is 1. For a nonnegative integer exponent the series terminates. For the Catalan application, use α=−1/2 and t=−4x. The resulting series converges for |x|<1/4 and is also valid formally.\\n'+src);
intro('For real α, let f(t) = (1 + t)ᵅ. Its derivatives at zero give the generalized binomial coefficients.');
box(80,307,1140,45,'Taylor’s formula at t = 0 gives the binomial expansion',27,gray);
box(80,478,1140,50,'For the Catalan generating function, take α = −1/2 and t = −4x.',27,gray);
page('GENERATING FUNCTIONS','The binomial coefficient for α = −1/2','Each successive factor decreases by one. Pull out −1/2 from every factor, then split (2n)! into its odd and even factors. The empty product is one when n=0. The factor (−4)ⁿ from the substitution cancels both the sign and the power of four.\n'+src);
intro('Each of the n factors contributes a minus sign and a denominator of 2.');
box(80,304,1120,47,'To simplify the odd product, separate the odd and even factors of (2n)!.',27,gray);
box(80,454,1120,47,'Substituting the odd product gives the central binomial coefficient up to a factor.',27,gray);
page('GENERATING FUNCTIONS','Extracting the Catalan coefficients','Differentiate xC(x) term by term. The coefficient of xⁿ becomes (n+1)Cₙ. Expand (1−4x) to the power −1/2. Multiplication by (−4)ⁿ cancels both signs and gives 2ⁿ times the product of the first n odd integers over n!. Pair with the even factors in (2n)! to finish.\\n'+src);
intro('Differentiate x C(x) so that the coefficient of xⁿ becomes (n + 1) Cₙ.');
box(80,313,1118,53,'Compare the coefficients of xⁿ on both sides using the binomial expansion.',28,gray);
box(80,487,1120,49,'For n = 3, we get 4C₃ = 20, so C₃ = 5. In general, divide by n + 1.',27,gray);
page('OTHER CATALAN MODELS','Triangulations of a convex polygon','Choose a fixed boundary edge. Its incident triangle leaves two smaller polygons, with a single edge allowed as an empty side. An (n+2)-gon has n triangles and n−1 diagonals in every triangulation.\n'+src);
intro('A convex (n + 2)-gon splits into n triangles along n − 1 nonintersecting diagonals.');
for(let i=0;i<5;i++)poly(194+222*i,362,96,5,[[i,(i+2)%5],[i,(i+3)%5]]);
eq(90,493,1100,'A pentagon has five triangulations, so C₃ = 5.',33);
note(72,565,1136,'The vertices stay fixed. Rotating a triangulation can produce a different one.');
page('OTHER CATALAN MODELS','Parenthesizations and the Tamari order','The Catalan objects are the possible full bracketings, equivalently the elements of the Tamari order. Different schedules of independent multiplications can yield one bracketing. Read every edge upward. The pentagon has two chains of different lengths.\n'+src+'\nhttps://arxiv.org/abs/0704.3731');
intro('There are five ways to fully parenthesize four factors in a fixed order.');
let pos=[[394,254],[220,364],[220,483],[563,417],[394,585]];
for(let [a,b] of [[0,1],[1,2],[2,4],[0,3],[3,4]]){let [x,y]=pos[a],[u,v]=pos[b];edge(x+(u-x)*28/(v-y),y+28,u-(u-x)*28/(v-y),v-28,gray,2.7)}
pos.forEach(([x,y],i)=>eq(x-147,y-25,294,['a(b(cd))','a((bc)d)','(a(bc))d','(ab)(cd)','((ab)c)d'][i],31,i===3?red:ink));
title(768,246,436,'One upward move');
eq(745,331,445,'((AB)C)  ↦  (A(BC))',34,blue);
body(769,426,450,'Apply this rule inside any larger\nexpression. The resulting order\nis the Tamari lattice.',139,27);
function partitionSlide(noncrossing){
const name=noncrossing?'Noncrossing partitions':'Nonnesting partitions';
const rule=noncrossing?'Arcs may nest, but cannot cross.':'Arcs may cross, but cannot nest.';
const examples=noncrossing?[[1,6,blue],[6,8,blue],[2,5,green],[3,4,red]]:[[1,4,blue],[2,5,green],[3,6,red],[6,8,red]];
const excluded=noncrossing?[[1,3,blue],[2,4,red]]:[[1,4,blue],[2,3,red]];
page('OTHER CATALAN MODELS',name,'Join consecutive elements of each block in increasing order. A crossing has endpoints a < c < b < d for arcs (a,b) and (c,d). A nesting has a < c < d < b. Neither can occur with fewer than four points. The examples on eight points use the same sets of left and right endpoints. Each family has Catalan cardinality.\\n'+src);
intro('Join consecutive members of each block by arcs. '+rule);
label(65,228,647,'An example on eight points',29,ink,ser,true);
label(728,228,487,'The only exclusion for n = 4',28,ink,ser,true);
arcs(113,435,79,examples,8);
arcs(833,435,93,excluded,4);
eq(55,492,671,noncrossing?'{1, 6, 8}    {2, 5}    {3, 4}    {7}':'{1, 4}    {2, 5}    {3, 6, 8}    {7}',29);
eq(733,492,477,noncrossing?'{1, 3}    {2, 4}':'{1, 4}    {2, 3}',29);
label(50,566,1180,noncrossing?'A crossing or nesting needs four distinct points. All five partitions of three points satisfy both rules.':'For n = 4, each rule admits 14 of the 15 partitions. The two rules exclude different partitions.',25,blue,sans);
}
partitionSlide(true);
partitionSlide(false);
page('EXERCISE','Which model would you use?','Leave the classification to the audience. A class here is a choice of convenient encoding, not an intrinsic dichotomy. The Tamari order adds structure to the same parenthesizations.\n'+src);
intro('Each family has a simple encoding by trees or by paths. Which one fits each family?');
tree([C,B],160,267,265,209,[blue,green]);note(100,508,391,'Planar binary trees');
path('SSSEEESE',855,480,55);note(782,508,365,'Dyck paths');
['Triangulations','Parenthesizations','Elements of the Tamari order','Noncrossing partitions','Nonnesting partitions'].forEach((t,i)=>label(441,234+60*i,395,t,25,ink,sans,true));
eq(80,580,1120,'Finding a direct bijection between the two families is harder.',30,red);

page('FUSS–CATALAN NUMBERS','Plane k-ary trees','A plane k-ary tree has either zero or k children at every vertex. Here k = q + 1. The root has k slots for the second internal vertex.\n'+fuss);
intro('Set k = q + 1. Each internal node has k ordered children. For q = 1 we get binary trees.');
let tri=[L,L,L];for(let i=0;i<3;i++){let a=tri.slice();a[i]=tri;tree(a,154+375*i,256,212,151,[blue,green,red]);note(101+375*i,430,322,['Left child','Middle child','Right child'][i])}
eq(76,502,1128,'For q = 2, k = 3 and n = 2, there are three choices for the second internal node.',28);

page('FUSS–CATALAN NUMBERS','A formula for ordered forests','An ordered list of r trees contributes a product of r generating functions. For n+r positive, the difference of binomials simplifies by factoring out the first binomial. Define B(0,0)=1 separately. Multiply the tree equation by the (r−1)st power of the generating function and compare coefficients.\n'+fuss);
intro('Let A(n, r) count ordered lists of r plane k-ary trees with n internal nodes in total.');
box(78,270,1130,49,'We claim that for n + r > 0, the following formula holds.',27,gray);
box(78,415,1140,78,'Call the right-hand side B(n, r) and set B(0, 0) = 1. To prove the formula by induction,\nwe check that B satisfies the same recurrence and initial values as A.',26,blue);
box(78,498,1136,42,'The tree equation gives the recurrence for A when n, r ≥ 1.',25,gray);
page('FUSS–CATALAN NUMBERS','The induction step and initial values','Write N=kn+r. Pascal’s identity splits both binomial coefficients. The two terms using N−1 correspond to r−1 and to n−1 with r+k−1 trees. A binomial coefficient with a negative lower index is zero. For n=0 every tree is a leaf. For r=0 the empty list has zero internal nodes. These boundary values determine every row by induction on r, given the previous row.\n'+fuss);
box(78,152,1140,46,'Set N = kn + r. Apply Pascal’s identity to both binomial coefficients in B(n, r).',26,gray);
box(78,369,1140,46,'Thus B satisfies the recurrence for A. Their initial values also agree.',27,blue);
box(78,477,1140,75,'Induct on n, and within each row induct on r. The recurrence now gives A(n, r) = B(n, r).\nTaking r = 1 gives the number of plane k-ary trees.',25,gray);
page('RATIONAL CATALAN NUMBERS','Dyck paths in a rectangle','The heights of the three east steps, read left to right, are the column lengths of the partition. They satisfy 3 ≥ y₁ ≥ y₂ ≥ 0, y₂ ≤ 1, y₃ = 0. The example has columns (3, 1, 0) and rows (2, 1, 1).\n'+rat);
intro('For coprime n and m, count paths from (0, m) to (n, 0) with mx + ny ≤ mn.');
path('SSESSESE',167,574,65);note(289,582,146,'(3, 0)');note(76,201,153,'(0, 5)');
title(537,244,659,'Seven paths in a 3 × 5 rectangle');
body(538,323,675,'The first column has height at most 3.\nThe second has height 0 or 1. The third is empty.',86);
body(538,424,664,'If the second height is 0, the first has four choices.\nIf it is 1, the first has three.',85);
eq(511,536,679,'Cat(3, 5) = 4 + 3 = 7',35,blue);
page('RATIONAL CATALAN NUMBERS','Why (n, n + 1) gives the classical case','At any integer x from 1 through n, the floor of (n+1)(n−x)/n is n−x. Every valid path begins with S. Removing that step leaves a classical path under x+y=n.\n'+rat);
intro('For every integer x with 1 ≤ x ≤ n, the two antidiagonals have the same integer height bound.');
path('SSEESE',186,512,86);path('SSSEESE',810,512,70,[red,blue,blue,blue,blue,blue,blue]);edge(810,302,1020,512,gray,1.3);
note(124,530,386,'The classical 3 × 3 square');note(716,530,438,'The initial S starts at (0, 4).');
eq(447,354,335,'⌊(n + 1)(n − x)/n⌋',29);eq(486,410,249,'= n − x',34,red);
note(66,587,1148,'Prepend one south step. Deleting it recovers the original path and the same partition.');
page('FIRST PROOF   ·   ALL FRAMES','Counting all paths in the rectangle','Choosing the positions of the east steps determines the path. Repeat its word in both directions and forget the starting vertex.\n'+rat);
intro('A path from (0, m) to (n, 0) has n east steps and m south steps. Choose the n positions for E.');
body(78,312,1140,'Repeat the word in both directions. Up to shifts, each periodic path gives n + m frames,\none for each possible starting step. These are the eight frames for one period with n = 3 and m = 5.',85,25);
const periodWord='SSESSESE',rot=i=>periodWord.slice(i)+periodWord.slice(0,i);
for(let i=0;i<8;i++){let x=87+141*i;path(rot(i),x+29,520,21,Array(8).fill(blue),false);note(x-10,526,140,rot(i))}
box(78,570,1150,72,'If gcd(n, m) = 1, all n + m paths are distinct. A shorter period repeated d times would give d ∣ n and d ∣ m.',23,blue);
page('FIRST PROOF   ·   ALL FRAMES','Sliding the frame along a periodic path','Repeat the word in both directions. A frame starts at a vertex and ends at its translate by (n,−m). The highest parallel line through a vertex supports the whole path. Two contacts differ by a multiple of (n,−m) because n and m are coprime.\n'+rat);
intro('The group ℤ/(n + m) shifts the frame. Each shift by one step rotates the word by one letter.');
for(let j=0;j<2;j++){
 const k=38,X=190+320*j,Y=302,u=X-(1-j)*k,v=Y-(1-j)*k,col=j?green:red;
 shape('rect',u,v,3*k,5*k,j?'#E1F0EA':'#FBE9DE');
 for(let i=0;i<=3;i++)edge(u+i*k,v,u+i*k,v+5*k,grid,1);
 for(let i=0;i<=5;i++)edge(u,v+i*k,u+3*k,v+i*k,grid,1);
 shape('rect',u,v,3*k,5*k,'none',col,2);
 edge(u-21,v-35,u+3*k+21,v+5*k+35,col,3);
 let x=X-2*k,y=Y-2*k;
 for(let [i,a] of [...'SESESSESSESESSE'].entries()){
 let xx=x+(a==='E'?k:0),yy=y+(a==='S'?k:0),on=i>=2+2*j&&i<10+2*j;
 edge(x,y,xx,yy,on?blue:'#9DAEBB',on?6:4);dot(x,y,on?blue:'#9DAEBB',on?3:2);x=xx;y=yy}
 dot(u,v,col,7);dot(u+3*k,v+5*k,col,7);
 if(!j)dot(X,Y,red,6);
 note(X-137,583,320,j?'Path stays below the line':'Path rises above the line',col);
}
body(714,218,505,'Choose the highest line of slope −m/n touching\nthe path. Start the frame at a contact point.',82,24);
body(714,310,510,'Since n and m are coprime, lattice points on\nthis line are spaced by (n, −m). There is just\none contact per period.',100,24);
box(714,414,510,76,'Exactly one of the n + m frames gives a path\nunder the antidiagonal.',24,green,true);
note(708,586,504,'For (3, 5), we get 56 / 8 = 7.');
page('SECOND PROOF   ·   SOUTH STEPS','Frames that start with a south step','A first E would cross the antidiagonal. Each orbit contains m frames starting with S, and the unique Dyck path is among them.\n'+rat);
intro('Every Dyck path starts with S. Choose n of the remaining n + m − 1 positions for E.');
for(let [j,i] of [0,1,3,4,6].entries()){
let x=144+225*j;path(rot(i),x,393,31,[red,...Array(7).fill(i?blue:green)],!i);note(x-53,399,200,rot(i),i?gray:green)}
body(79,448,1140,'Move the frame from one south step to the next. This ℤ/m action cycles through m distinct paths\nfor each periodic path. Exactly one stays under the antidiagonal.',75,26);
eq(814,548,374,'35 / 5 = 7',31,blue);

page('THIRD COUNT   ·   EAST STEPS','Frames that end with an east step','A final south step would start at (n,1), above the antidiagonal. Choosing the final E gives the column action. The factorial expressions agree.\n'+rat);
intro('Every Dyck path ends with E. Choose m of the remaining n + m − 1 positions for S.');
for(let [j,i] of [3,6,0].entries()){
let x=122+182*j;path(rot(i),x,385,30,[...Array(7).fill(i?blue:green),red],!i);note(x-51,391,192,rot(i),i?gray:green)}
body(680,225,550,'Move the end of the frame to the next E.\nThe ℤ/n action gives n distinct paths, and\nexactly one stays under the antidiagonal.',112,26);
eq(690,354,495,'21 / 3 = 7',30,blue);
box(80,454,1120,50,'All three counts agree after expanding the binomial coefficients.',26,ink,true);
page('RATIONAL CATALAN NUMBERS','The Fuss–Catalan case of the rational formula','Put m=qn+1, which is coprime to n. For 1 ≤ x ≤ n, the integer height bound is q(n−x). Remove the first S to get a path in the smaller rectangle. To recover preorder, reverse the remaining word, read E as an internal node and S as a leaf, and append a final leaf.\n'+fuss+'\n'+rat);
intro('Set m = qn + 1. Any common divisor of n and m divides m − qn = 1.');
path('SSSESSE',135,521,59,[red,blue,blue,blue,blue,blue,blue]);edge(135,285,253,521,gray,1.5);
title(455,237,731,'The east-step count simplifies');
eq(420,422,755,'This counts plane (q + 1)-ary trees with n internal nodes.',29,blue);
note(401,492,815,'For q = 2 and n = 2, the first column can have height 0, 1 or 2.');
note(67,554,328,'(2, 5) with the first S in red');
page('BEYOND COPRIME PAIRS','Interior lattice points on the antidiagonal','If gcd(n,m)>1, several cuts may attain the minimum, and some words have nontrivial stabilizers. In the 2 by 2 square the orbit of SSEE has four words and the orbit of SESE has two. Each orbit contributes one Dyck path in this example. Bizley treats arbitrary gcd and counts by contacts with the antidiagonal.\n'+rat);
intro('For (2, 2), the path can touch the antidiagonal inside the square and a word can repeat.');
path('SSEE',157,447,94);path('SESE',520,447,94);dot(614,353,red,7);
note(86,464,332,'SSEE has four rotations.');note(452,464,332,'SESE has only two.');
title(811,244,407,'Two valid paths');
body(813,315,425,'The six words split into orbits\nof sizes 4 and 2. Dividing by 4\nwould give 6/4 instead of 2.',139,26);
box(84,550,1120,63,'For the general count, see M. T. L. Bizley (1954), Journal of the Institute of Actuaries 80, 55–62.',23,gray);
page('TREE SYMMETRIES','What the tree makes visible','Swapping two child subtrees is immediate on a tree. A chosen bijection transports it to paths, but finding the corresponding pair of subwords requires parsing the path. Equal child subtrees give a fixed point. With k children, the symmetric group permutes the k positions and the cyclic subgroup rotates them. This is the symmetry used in the team’s Round 1 work.\nMighty Math Magicians, Round 1, Problem 137. https://github.com/syomazh/mighty-math-magicians/blob/main/report.pdf');
intro('Paths accommodate any rational slope. Trees make local permutations of children easy to see.');
tree(C,126,256,176,150,[blue,green]);tree(D,502,256,176,150,[green,blue]);eq(309,292,186,'↔',48,red);
eq(83,436,264,'SSEE',30,blue);eq(457,436,264,'SESE',30,blue);
title(777,241,432,'Swapping two children');
body(780,315,448,'Unequal subtrees trade places.\nEqual subtrees give a fixed point.',92,26);
body(780,423,452,'On a path, we must first find the\ntwo pieces in S P E Q.',90,26);
eq(65,560,1150,'With k children, we can permute all k subtrees or rotate them cyclically.',29);

await (await PresentationFile.exportPptx(p)).save('candidate.pptx');console.log(p.slides.items.length);
