use std::fs;
use std::path::PathBuf;
use tauri::Manager;

fn score_file(app: &tauri::AppHandle) -> PathBuf {
    let dir = app.path().app_data_dir().expect("failed to get app data dir");
    fs::create_dir_all(&dir).ok();
    dir.join("score.txt")
}

#[tauri::command]
fn get_score(app: tauri::AppHandle) -> i64 {
    let path = score_file(&app);
    fs::read_to_string(&path)
        .ok()
        .and_then(|s| s.trim().parse().ok())
        .unwrap_or(0)
}

#[tauri::command]
fn set_score(app: tauri::AppHandle, value: i64) {
    let path = score_file(&app);
    fs::write(&path, value.to_string()).ok();
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![get_score, set_score])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
