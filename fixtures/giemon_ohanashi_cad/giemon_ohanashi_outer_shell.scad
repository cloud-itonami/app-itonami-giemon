// giemon_ohanashi_outer_shell.scad AWAI-4681 kotoba.giemon.cad
fillet_radius = 2.5;
assembled_height = 280;
base_radius = 77.5;
module outer_shell() { difference() { hull() { cylinder(h = assembled_height, r = base_radius, $fn = 64); translate([0,0,assembled_height]) sphere(r = base_radius, $fn = 64); } translate([0,0,2]) cylinder(h = assembled_height - 4, r = base_radius - 2.5, $fn = 64); } }
module shutter_housing() { translate([0,-72.5,232]) cube([44,4,30], center=true); }
outer_shell();
shutter_housing();
