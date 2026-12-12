#donotrun
// _DonutTransform
// M3Formulas/_DonutTransform.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Offset   default 4
//   Double  ROffset  default 0.5
//   Double  Order    default 5
//
// Description:
//
// Based on Aexions ideas, this performs a toroidal transform to be used as first formula as pre-transform, and choosing 'repeat from here' on the next formula(s).
//
// It is a 3d transform, but the result is 4d, so a combination with 4d formulas would make a better sense (like the 4D ABox).
//
// const float delta=rOffset;
// const float angle=atan2(ny,nx)*Order;
// const float radius=sqrt(nx*nx+ny*ny);
// const float t_radius=radius-Offset;
// x =sin(angle)*radius-delta;
// y =cos(angle)*radius-delta;
// w =t_radius*t_radius+z*z-delta;
// z =z-delta;
// // ... and do the same for C values
// f32(x) = double(float(x))

#group _DonutTransform
// Offset
uniform float Offset; slider[-8,4,8]
// ROffset
uniform float ROffset; slider[-2,0.5,2]
// Order
uniform float Order; slider[-10,5,10]
#group default

void mb3d_donuttransform_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float z0 = z;
	float t1 = sqrt(it.J1 * it.J1 + it.J2 * it.J2);
	float t2 = m3_f32(t1 - Offset);
	float t3 = m3_f32(atan(x, y) * Order);
	float rxy = sqrt(x * x + y * y);
	float t4 = m3_f32(rxy - Offset);
	float t5 = m3_f32(atan(it.J1, it.J2) * Order);
	it.J4 = it.J3 * it.J3 - ROffset + t2 * t2;
	x = sin(t3) * m3_f32(rxy) - ROffset;
	y = cos(t3) * m3_f32(rxy) - ROffset;
	z = z0 - ROffset;
	w = z0 * z0 - ROffset + t4 * t4;
	it.J1 = sin(t5) * m3_f32(t1) - ROffset;
	it.J2 = cos(t5) * m3_f32(t1) - ROffset;
	it.J3 = it.J3 - ROffset;
}
