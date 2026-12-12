#donotrun
// _PartlyJuliaRoff
// M3Formulas/_PartlyJuliaRoff.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double  X sphere       default 0
//   Double  Y sphere       default 0
//   Double  Z sphere       default 0
//   Double  Radius sphere  default 0
// Constants: double const0 = 1e-10
//
// A pretransform to disable the julia mode outside a spheres radius.
// Julia offsets are kept, so a real non-julia mode will usually not appear.
//
// xt = Px - X_sphere
// yt = Py - Y_sphere
// zt = Pz - Z_sphere
// r = Sqrt(Sqr(xt) + Sqr(yt) + Sqr(zt))
// if r > Radius_sphere {
//   rt = r - Radius_sphere;
//   if Abs(r) < 1e-10 r = sign(r) * 1e-10
//   m = rt / r
//   Cx = Cx + xt * m
//   Cy = Cy + yt * m
//   Cz = Cz + zt * m
// }
//
//
// There will be also some strange boxes if used in non-julia mode.
//
// Thanks to Luca for the idea of using a radius.

#group _PartlyJuliaRoff
// X sphere
uniform float X_sphere; slider[-2,0,2]
// Y sphere
uniform float Y_sphere; slider[-2,0,2]
// Z sphere
uniform float Z_sphere; slider[-2,0,2]
// Radius sphere
uniform float Radius_sphere; slider[-2,0,2]
#group default

void mb3d_partlyjuliaroff_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float t1 = it.C1 - X_sphere;
	float t2 = it.C2 - Y_sphere;
	float t3 = it.C3 - Z_sphere;
	float t4 = sqrt(t1 * t1 + t2 * t2 + t3 * t3);
	bool t5 = Radius_sphere < t4;
	float t6 = (t4 - Radius_sphere) / (t4 > 1.0e-10 ? t4 : t4 < 0.0 ? -1.0e-10 : 1.0e-10);
	it.J1 = t5 ? t1 * t6 + it.J1 : it.J1;
	it.J2 = t5 ? t2 * t6 + it.J2 : it.J2;
	it.J3 = t5 ? t3 * t6 + it.J3 : it.J3;
}
