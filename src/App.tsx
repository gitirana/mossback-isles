import { World } from './scene/World'
import { DaySummaryCard } from './ui/DaySummaryCard'
import { DebugHud } from './ui/DebugHud'
import { DialogueBox } from './ui/DialogueBox'
import { FadeOverlay } from './ui/FadeOverlay'
import { Hud } from './ui/Hud'
import { InteractionPrompt } from './ui/InteractionPrompt'
import { NoteModal } from './ui/NoteModal'
import { SellModal } from './ui/SellModal'
import { ShopModal } from './ui/ShopModal'

export default function App() {
  return (
    <>
      <World />
      <InteractionPrompt />
      <Hud />
      <DebugHud />
      <DialogueBox />
      <FadeOverlay />
      <DaySummaryCard />
      <NoteModal />
      <ShopModal />
      <SellModal />
    </>
  )
}
