#donotrun
// _BenesiUnSpheric
// M3Formulas/_BenesiUnSpheric.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  Scale  default 0.81649658092773
//
// Description:
//
// Warps a sphere to a cube; transform made by M.Benesi, optimized by
// Luca. Inverse of "_BenesiSpheric". Can be used in conjunction
// with it for cool effects (place some formulas in the middle
// to see what happens).
//
// void unSpheric (inout vec3 z) {
//
// float rCyz= (z.y*z.y)/(z.z*z.z);
// if (rCyz<1.) {rCyz=1./sqrt(rCyz+1.);} else {rCyz=1./sqrt(1./rCyz+1.);}
// z.yz*=rCyz;
//
//
// float rCxyz= (z.y*z.y+z.z*z.z)/(z.x*z.x);
// if (rCxyz<1.) {rCxyz=1./sqrt(rCxyz+1.);} else {rCxyz=1./sqrt(1./rCxyz+1.);}
// z.xyz*=rCxyz*sr32;
// }

#group _BenesiUnSpheric
// Scale
uniform float Scale; slider[-2,0.81649658092773,2]
#group default

void mb3d_benesiunspheric_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = y * y / (z * z);
	float t2 = 1.0 / sqrt((t1 < 1.0 ? t1 : 1.0 / t1) + 1.0);
	float t3 = t2 * z;
	float t4 = t2 * y;
	float t5 = (t3 * t3 + t4 * t4) / (x * x);
	float t6 = 1.0 / sqrt((t5 < 1.0 ? t5 : 1.0 / t5) + 1.0) * Scale;
	x = x * t6;
	y = t4 * t6;
	z = t3 * t6;
}
