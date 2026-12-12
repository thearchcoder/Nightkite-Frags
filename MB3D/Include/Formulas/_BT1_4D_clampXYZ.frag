#donotrun
// _BT1_4D_clampXYZ
// M3Formulas/_BT1_4D_clampXYZ.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1, SIPOWER=2
// Parameters
//   Double  Scale  default 2
//   Double  xOff   default 2
// Constants: double const0 = 0.816496580927726, double const1 = 0.5773502691896258, double const2 = 0.7071067811865475, double const3 = 0.8660254037844387, double const4 = 0.5
//
// Description:  This isn't very different from the 3d version of Transform 1.  This particular 4d version keeps the original magnitude of xyz=sqrt(x^2+y^2+z^2) and scales xyz so that they keep the same magnitude because a portion of the magnitude becomes part of the w variable when you use this... this keeps the total magnitude the same if you're doing a 3d fractal, but introduces a bit more... not much.  The 3d version is pretty much the best because it is faster.. although in the future, higher dimensional versions might become more interesting as processing power increases.
//
//   Maybe the math... adding cos(sqrt(1/dimensions)) and sin(sqrt((dimensions-1)/dimensions)) can help people understand non-visualizable concepts such as rotations in extra dimensions.
//
//  calculate magnitude of xyz
//  Rotate from x (-1,0,0,0)-->(1,0,0,0) to "mag axis" (-1,-1,-1,-1) --> (1,1,1,1)
//  Take absolute value of variables
//  Rotate back to x axis;
//  normalize xyz;
//   multiply by original magnitude;
//  scale and add in offset
//
//
// rxyz=sqrt(x^2+y^2+z^2);
// new w=abs(x*sqrt(1/4) + w*sqrt(3/4));  //  (yes... sqrt of 1/4 is... 1/2 !@#!)
// x= x*sqrt(3/4) - w/2;    //  yup...
// tx=(x*sqrt(2/3)-z*sqrt(1/3))*sqrt(1/2);
// z=abs(x*sqrt(1/3) + z*sqrt(2/3));
// x=abs(tx-y*sqrt(1/2));
// y=abs(tx+y*sqrt(1/2));
//
//
// tx=x*sqrt(1/2)+y*sqrt(1/2);
// y=-x*sqrt(1/2)+y*sqrt(1/2);
// x=tx*sqrt(2/3)+z*sqrt(1/3);
// z=-tx*sqrt(1/3)+z*sqrt(2/3);
// tx=x*sqrt(3/4)+w*sqrt(1/4);  //.5!#!@#
// w=-x*sqrt(1/4) +w*sqrt(3/4);
//
// rxyz=rxyz/sqrt(x^2+y^2+z^2);
// x*=rxyz;
// y*=rxyz;
// z*=rxyz;
//
//
// x=scale*tx-offset;  //scale =2    offset=2
// y=scale*y;
// z=scale*z;
// w=scale*w;
//
//
//
// :D
//
//   M Benesi

#group _BT1_4D_clampXYZ
// Scale
uniform float Scale; slider[-4,2,4]
// xOff
uniform float xOff; slider[-4,2,4]
#group default

void mb3d_bt1_4d_clampxyz_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = 0.8660254037844387 * x - 0.5 * w;
	float t2 = 0.7071067811865475 * (0.816496580927726 * t1 - 0.5773502691896258 * z);
	float t3 = 0.7071067811865475 * y;
	float t4 = abs(t2 - t3);
	float t5 = abs(t2 + t3);
	float t6 = 0.7071067811865475 * (t4 + t5);
	float t7 = abs(0.5773502691896258 * t1 + 0.816496580927726 * z);
	float t8 = 0.816496580927726 * t6 + 0.5773502691896258 * t7;
	float t9 = abs(0.5 * x + 0.8660254037844387 * w);
	float t10 = 0.8660254037844387 * t8 + 0.5 * t9;
	float t11 = 0.7071067811865475 * (t5 - t4);
	float t12 = 0.816496580927726 * t7 - 0.5773502691896258 * t6;
	float t13 = sqrt(x * x + (y * y + z * z)) / sqrt(t10 * t10 + (t11 * t11 + t12 * t12));
	x = t13 * t10 * Scale - xOff;
	y = t11 * Scale * t13;
	z = t12 * Scale * t13;
	w = 0.8660254037844387 * t9 - 0.5 * t8;
}
