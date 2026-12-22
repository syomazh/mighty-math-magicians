from pypdf import PdfReader, PdfWriter, Transformation
from pathlib import Path
slides=PdfReader('base.pdf')
formulas=PdfReader('formulas.pdf')
assert len(slides.pages)==25
writer=PdfWriter()
for page in slides.pages:
    writer.add_page(page)
for i,(page,x,y,size) in enumerate([(5,889,576,3.65),(8,640,257,3.25),(8,640,425,3.35),(8,640,591,3.55),(15,640,560,2.65),(15,640,613,2.92),(15,640,365,3.15),(16,640,600,3.05),(6,640,253,3.2),(6,640,408,3.03),(6,640,573,3.3),(4,282.5,510,3.02),(4,640,510,3.02),(4,997.5,510,3.02),(5,640,230,3.05),(5,640,356,3.0),(5,640,477,3.15),(7,640,257,3.35),(7,640,398,3.38),(7,640,564,3.65),(14,640,594,2.94),(23,810,357,3.0),(15,640,237,2.88),(23,810,575,2.85),(16,640,222,2.24),(16,640,316,2.62),(16,640,445,2.81),(18,612,267,3.4),(19,640,257,3.2),(20,958,537,2.91),(21,464,578,3.25),(22,640,563,2.78),(17,876,632,2.45)]):
    f=formulas.pages[i]
    w,h=float(f.mediabox.width),float(f.mediabox.height)
    target=writer.pages[page-1]
    scale=float(target.mediabox.width)/1280
    transform=Transformation().scale(size*scale).translate((x-w*size/2)*scale,(720-y-h*size/2)*scale)
    target.merge_transformed_page(f,transform)
writer.add_metadata({'/Title':'Catalan numbers, trees and Dyck paths','/Author':'Mighty Math Magicians'})
writer.write('rebuilt.pdf')
