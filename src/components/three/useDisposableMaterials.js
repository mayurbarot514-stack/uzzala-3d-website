import { useEffect, useMemo } from 'react';

export default function useDisposableMaterials(createMaterials) {
  const materials = useMemo(createMaterials, []);

  useEffect(
    () => () => {
      materials.forEach((material) => material.dispose());
    },
    [materials],
  );

  return materials;
}
