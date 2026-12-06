/**
 * Submit button whose paper plane takes off on hover and focus.
 * Adapted from Uiverse.io by adamgiebl ("smart-moth-68"), MIT licence.
 */
export function SendButton({ label, className = "" }: { label: string; className?: string }) {
  return (
    <button type="submit" className={`d-send ${className}`}>
      <span className="d-send-icon" aria-hidden="true">
        <span className="d-send-wing">
          <svg height="24" width="24" viewBox="0 0 24 24">
            <path
              d="M1.946 9.315c-.522-.174-.527-.455.01-.634l19.087-6.362c.529-.176.832.12.684.638l-5.454 19.086c-.15.529-.455.547-.679.045L12 14l6-8-8 6-8.054-2.685z"
              fill="currentColor"
            />
          </svg>
        </span>
      </span>
      <span className="d-send-label">{label}</span>
    </button>
  );
}
