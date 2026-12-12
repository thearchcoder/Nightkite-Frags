#donotrun
// _BSkewXmaxV1
// M3Formulas/_BSkewXmaxV1.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  xMin         default 0.707
//   Double  xScale       default 0
//   Double  xMax         default 1.414
//   Double  yzMin        default 0.5
//   Double  yzScale      default 0
//   Double  yzMax        default 1
//   Double  xPixelMin    default 0.707
//   Double  xPixelScale  default 0
//   Double  xPixelMax    default 1.414
//
// Description:  Alters the x variable- which the T1 Pine Tree Mandelbulb revolves around.  Altering the one variable, rotating around the x axis, doing things to only the x variable... it works well with that particular type of fractal.
//
//
//   This formula isn't complete.  I wrote it, made an assembly language mistake, and it was surrendipitous, so here we are.  I didn't finish adding everything that I intended to add, or setting it up completely.  This is an alpha version.
//
//   This formula WILL be changed, thus the "V1" at the end of its name.  The newer one will be V2, and have different features.
//
//
// ss1= (xmax-|x|)*(|x|-xmin) * ScaleX;
// ss2 = (xpixelmax-|xpixel|)* (|xpixel|-xpixelmin) *pixelScale;
// yz = sqrt(y^2+z^2)*yzScale    //finish yzpart... still have 2 options that don't work!!!
//
// x' = x- yz -ss1-ss2;
//
//
// :D
//
//   M Benesi

#group _BSkewXmaxV1
// xMin
uniform float xMin; slider[-2,0.707,2]
// xScale
uniform float xScale; slider[-2,0,2]
// xMax
uniform float xMax; slider[-2.828,1.414,2.828]
// yzScale
uniform float yzScale; slider[-2,0,2]
// xPixelMin
uniform float xPixelMin; slider[-2,0.707,2]
// xPixelScale
uniform float xPixelScale; slider[-2,0,2]
#group default

void mb3d_bskewxmaxv1_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = sqrt(y * y + z * z) * yzScale + (abs(x) - xMin) * (xMax - abs(x)) * xScale;
	x = x - (t1 + abs(it.J1) * (abs(it.J1) + xPixelMin) * xPixelScale);
}
