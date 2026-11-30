import type { LabType } from '../../types/course';
import { InterfaceMapLab } from './InterfaceMapLab';
import { CellInputLab } from './CellInputLab';
import { FormatBasicLab } from './FormatBasicLab';
import { NumberFormatsLab } from './NumberFormatsLab';
import { HideColumnsLab } from './HideColumnsLab';
import { PrecedenceLab } from './PrecedenceLab';
import { ReferenceDragLab } from './ReferenceDragLab';
import { AbsoluteRefLab } from './AbsoluteRefLab';
import { PasteSpecialLab } from './PasteSpecialLab';
import { RpaCalcLab } from './RpaCalcLab';
import { ConsolidationLab } from './ConsolidationLab';
import { AppMenuLab } from './AppMenuLab';
import { AutofillSimLab } from './AutofillSimLab';
import { ConditionalFormatLab } from './ConditionalFormatLab';
import { ValidationSimLab } from './ValidationSimLab';
import { FreezeProtectLab } from './FreezeProtectLab';

const registry: Record<LabType, React.FC> = {
  'interface-map': InterfaceMapLab,
  'cell-input': CellInputLab,
  'format-basic': FormatBasicLab,
  'number-formats': NumberFormatsLab,
  'hide-columns': HideColumnsLab,
  'precedence-lab': PrecedenceLab,
  'reference-drag': ReferenceDragLab,
  'absolute-ref': AbsoluteRefLab,
  'paste-special': PasteSpecialLab,
  'rpa-calc': RpaCalcLab,
  consolidation: ConsolidationLab,
  'app-menu': AppMenuLab,
  'autofill-sim': AutofillSimLab,
  'conditional-format': ConditionalFormatLab,
  'validation-sim': ValidationSimLab,
  'freeze-protect': FreezeProtectLab,
};

export const LessonLab: React.FC<{ type: LabType }> = ({ type }) => {
  const Lab = registry[type];
  return <Lab />;
};