## Plan W34: The Gait and the Hem

The first two editable character meshes now have distinguishable bulk, tools, faces and clothing, but no skeleton and no simulated fabric. The next small animation study should preserve their identities instead of disguising that gap.

Use one separate copy of the original Blender assets. Test a modest skeleton and three poses or an authored short motion: neutral, deliberate step, and quiet tool lift. If feet or hands detach, the rig fails. Coat layers and hair may move with restrained authored bones if there is valid deformation; do not call this cloth or hair simulation unless a real tested system is present.

Export a small local GLB with the resulting motion and verify that Godot can import the named clips and that the ordinary front/profile views preserve the same silhouettes. Static reference remains fallback. Do not overwrite or automatically substitute the current game avatars, publish assets, or declare detailed animation on the basis of editor import alone.
